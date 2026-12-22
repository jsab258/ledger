# T4. What crosses from the browser build into Unreal, and what it costs

Measured in the cloud, 22 December 22:39 to 23 December 00:20, Swiss time. No Unreal was opened.

## In short

**The sums cross. The picture mostly has to be made again.**

- Three pieces were turned into Unreal's language, outside Unreal: how the car drives, crashes and walls, and the camera. The car took 10 minutes with its tests. All three took 42 minutes.
- They behave the same. In the ten drives the two cars were never further apart than the width of an atom.
- They part only because the two languages round the last digit of a sine or a power differently. With the browser's own answers put in, all thirty test drives are the same to the last digit.
- One warning. With shorter numbers (single precision) the car ended the two-minute drive half a metre off. After hard knocks it was up to hundreds of metres off.
- The build's file of car numbers was read as it is by the reader our Unreal game already uses.
- Models, movement clips and sounds: likely to come over after small conversions. Not tried with these files.
- To be made again: street surfaces, wet ground, light, windows, dents, smoke, screens. The street has no model file. Code builds it at every start.
- Not started: the rules that move Frank, the passers-by and the traffic. They are nearly seven times as much code. At tonight's pace that is about five hours, an estimate.

**Not shown:** how it feels, looks or runs inside Unreal, and what fitting it in costs.

---

## 1. What was used

One frozen set: the copy of the build as he played it, `C:\Users\Jafar\driving\builds\played-22-dec`. The car files being changed tonight were left out of the main test. All six are byte for byte the ones we had copied earlier.

| File | Written | Size, characters |
|---|---|---|
| car.js | 22 Dec 16:27:02 | 25,574 |
| collide.js (crashes, walls, loose things) | 22 Dec 17:38:35 | 62,380 |
| camera.js | 22 Dec 18:26:01 | 31,587 |
| layout.js (the town as numbers) | 22 Dec 16:47:20 | 29,071 |
| util.js | 21 Dec 23:49:46 | 975 |
| handling.json (all car, crash and camera numbers) | 22 Dec 17:38:35 | 11,699 |

The build was laid out for this. docs/ARCH.md line 12 forbids the picture library in car, camera and collide, "so they can move into the big game".

Everything is in `/tmp/claude-0/-home-claude/a86be163-abbc-5a28-a1a1-eb2e87deef58/scratchpad/cross` (README.txt there says how to run it).

## 2. The clock

The time of one Opus 5.6 session in the cloud, waits for the machine included.

| Stage | From | To | Minutes |
|---|---|---|---|
| Rules, choosing the file set, reading car.js and its papers | 22:39:34 | 22:40:28 | 1 |
| **Car** into C++, with the ground under it and a reader for the numbers | 22:40:28 | 22:43:52 | 3.4 |
| Ten drives recorded, both played, compared | 22:43:52 | 22:45:14 | 1.4 |
| Why they part; other compilers; single precision; two unseen drives; four changed numbers | 22:45:14 | 22:50:32 | 5.3 |
| Reading camera.js and collide.js | 22:50:32 | 22:51:18 | 0.8 |
| **Crashes and walls** into C++ | 22:51:18 | 22:55:42 | 4.4 |
| Thirteen crash drives recorded, played, compared | 22:55:42 | 22:57:53 | 2.2 |
| **Camera** into C++ | 22:57:53 | 23:01:05 | 3.2 |
| Its test, played and compared | 23:01:05 | 23:03:24 | 2.3 |
| Trying to break walls and camera | 23:03:24 | 23:22:29 | 19.1 |
| Our own records, the build sorted by kind | 23:22:29 | 23:24:20 | 1.9 |
| Tonight's own car change carried over and tested | 23:24:45 | 23:28:05 | 3.3 |
| A copy that keeps to our Unreal module's rules | 23:28:17 | 23:33:04 | 4.8 |
| How sharp is the test; gaps closed; all proofs again (mostly waiting for the machine) | 23:33 | 00:14 | 41 |

The camera could not go before the walls: it asks collide.js what stands between it and the car. So the order was car, walls, camera.

**How much was turned:** car.js, camera.js, util.js, the ground part of layout.js, and collide.js except two functions. About 127,000 characters.
**Left out of collide.js:** `scuff` (line 278, shoes kicking broken bits) and `solidsNear` (line 265, one question about everything solid).
**Also not turned:** traffic, and the rescues in main.js that lift a stuck car out.

## 3. How close the two are

### The ten drives asked for (car alone, 120 steps a second)

"5.3e-12" means 5.3 millionths of a millionth. The largest gap at any step of the drive is given.

| Drive | Steps | Place, m | Heading, degrees | Speed, m/s | Front wheels, degrees | Wheel turning, rad/s | Revs | Gear |
|---|---|---|---|---|---|---|---|---|
| Starting | 2,640 | 5.2e-13 | 4.2e-12 | 3.6e-13 | 4.7e-16 | 1.3e-10 | 5.0e-10 | same |
| Full brake | 840 | 7.1e-15 | 0 | 7.1e-15 | 0 | 7.8e-14 | 2.5e-12 | same |
| Full turn, 10 mph | 1,680 | 9.0e-15 | 7.6e-14 | 5.3e-15 | 2.9e-14 | 3.4e-14 | 1.1e-12 | same |
| Full turn, 20 mph | 1,680 | 2.7e-14 | 1.3e-13 | 6.2e-15 | 9.5e-15 | 8.2e-14 | 2.3e-12 | same |
| Full turn, 30 mph | 1,680 | 2.7e-13 | 3.4e-13 | 4.3e-14 | 2.9e-14 | 1.7e-13 | 5.9e-12 | same |
| Handbrake turn | 1,080 | 3.5e-14 | 1.3e-13 | 1.2e-14 | 1.3e-14 | 1.1e-13 | 2.7e-12 | same |
| Reverse | 2,400 | 2.6e-12 | 7.5e-11 | 9.4e-12 | 6.7e-14 | 1.1e-10 | 2.6e-9 | same |
| Kerb | 1,920 | 7.9e-13 | 1.2e-12 | 4.1e-13 | 4.4e-14 | 4.2e-11 | 2.5e-10 | same |
| Damaged car | 4,800 | 2.7e-12 | 1.2e-11 | 5.3e-12 | 4.6e-12 | 1.8e-9 | 3.9e-9 | same |
| Mixed, two minutes, noisy thumb | 14,400 | 5.3e-12 | 1.0e-12 | 4.1e-13 | 1.1e-12 | 1.2e-11 | 4.3e-10 | same |

Every event (gear changes, kerb knocks, starts, stalls) came at the same step in both. The C++ car agreed at its first run. The only slip on the way was in my test program.

### Walls, crashes, loose things and the eye

- **Thirteen crash drives.** Head on, along a wall, posts, sign posts that fall, parked cars, the yard, being stuck, a gap too narrow, two minutes lost in town. Agreement at the first run. The most the car was apart: 0.18 mm, in the last of them. All others stayed under a thousandth of a millimetre. Events were the same, dents within a tenth of a millimetre.
- **The camera.** Behind, near, in the seat, on foot, getting in and out, looking about. Agreement at the first run. The most the eye was apart: under a millionth of a millimetre.
- **Five more drives** were added later for code that no drive had touched. In one of them, broken bits and a moving car in heaps of loose things, a light thing ended up to 22 m apart and the car 1.5 cm. The next part says why.

### Where they part, and why

1. **Only the last digit of sines and powers.** Chrome and the C++ library round some answers differently in the last place (3 in a hundred sines, 59 in a hundred of one kind of power, never by more than one last place).
2. **The proof.** Every such answer of the browser was written down and handed to the C++ program. Then all 12 car drives, all 18 wall drives and all 18 eye drives were the same to the last digit, at every step. The C++ never asked for a sine that the browser had not asked for. So the translation adds no difference of its own in anything these drives reach.
3. **Small gaps grow where the car itself is touchy.** When the original was started a hundredth of a millionth of a millionth of a metre to the side, it parted from itself as much as the C++ did. In the ten drives that is nothing. In a heap of cartons it is a different heap.
4. **The order of the sums does not matter much.** Unreal builds a game with loose maths by default (our own note, ue-probe LedgerProbe.Build.cs lines 8 to 15). With loose maths the ten drives still agreed to 0.02 millionths of a millimetre.
5. **Single precision does matter.** The same code with short numbers:

| | Double | Single |
|---|---|---|
| Ten drives, most apart | 5.3e-12 m | 0.73 m (damaged car) |
| Mixed two minutes, at the end | 5.2e-12 m | 0.48 m |
| Unseen drive with blows, 90 s | 0.14 mm | 220 m, 321 events instead of 65 |

These are blind replays of recorded thumbs. A man at the pad would steer against it. Whether he would feel it is not tested.

## 4. Trying to break it

- **One number changed in both** (tyre grip, brake, front spring, sums per step, bounce, friction, weight, two camera numbers, one at a time). They still agreed. Three drives did part: 34 cm and 5.6 m in the long unseen drive with blows, 14 m in the yard among loose things. Run again with the browser's own sines, all three were the same to the last digit. The original parts from itself in the same places by as much (1.0 m, 6.4 m and 4.5 m) when its start is moved by a hair.
- **The change moves the car itself**, by up to 44 m (car alone) and 200 m (with walls), so the test can see it. Changed on one side only, the gap showed at once.
- **Drives not used while building:** two for the car, two for the walls. Same result.
- **Sixty faults put in on purpose** (one number five per cent off, or one plus turned into a minus). The comparison noticed 52. The eight it missed were mostly in places no drive reached or no column showed: a reversing lamp, the height of a knock, the eye in tight corners. A running man, the lamps and the place of each knock were added after that. Those eight faults were not put in again.
- **How much of the C++ the drives run:** 3,021 of 3,066 statements.
- **Other compilers:** two compilers, no speeding up, full speeding up: same result.

## 5. What Unreal's own rules would trip over

Tried by building a copy under the settings of our own Unreal module. It gave the same results, bit for bit, in 46 of 46 result files.

- The word PI is already taken in Unreal. One rename.
- Our module may not use exceptions (LedgerProbe.Build.cs line 98). The number reader was swapped for the one the module already has (MiniJson.h). It read handling.json as it is. A number that is missing is now named and no longer stops the program.
- "Not a number" used as a mark for "nothing yet" (collide.js line 190) fails under loose maths. My own test program fell into this once. In the C++ it is a plain yes or no.
- Dents must stay in short numbers (collide.js line 14), all else in long ones, or the two part.
- Unreal counts in centimetres and has height as the third axis: its X, Y, Z are our x, z, y times 100, as our module already does it (CrimeProbe.cpp line 568, SliceCharacter.cpp line 1638). A point on the car came out in the same spot by both roads.

**A second fact for upkeep.** Tonight another session rewrote part of the steering (car.js of 22:49, collide.js of 22:31, handling.json of 23:08). Carrying that change into the C++ and testing it took 3.3 minutes. The two agreed again. Its new save and load of the car's state was not carried.

**Speed, this cloud machine:** car, walls and eye together take 23 millionths of a second a step in C++ and about 120 in the browser's language.

**Against our own rule of 20 November:** ONE-SHOT-PORTING.md, last paragraph, says the feel of the car is "the builder's to match in Unreal, not to port". Tonight shows the car's sums can be carried over exactly. It does not show that the feel is.

## 6. Everything in the driving build, by kind

Sizes are of the played copy: 543 files, 571 MB. "Shown" means seen working, tonight or in our own records. "Likely" means a like case is in our records. "Not known" means no record.

| What | How much | Opens as it is | Must be turned | Made again | Sure? | How we know |
|---|---|---|---|---|---|---|
| **Code that knows no picture library** | | | | | | |
| Car, walls and crashes, camera, ground | 149,587 characters, 5 files | | yes, done tonight | | shown, outside Unreal | parts 2 to 4 |
| Moves of Frank and the passers-by, traffic, the two jobs | 846,227 characters, 23 files. Three of them (Frank, a person, the jobs) touch the library in 33 places | | yes | the places where it meets bones and pictures | likely | Same style: plain sums on lists, no clock, no chance (people/body.js lines 1 to 2). It writes to the bones in one place (body.js lines 285 to 289). Our own town rules crossed the same way: 102,997 checks, no failure (REVIEW-04-game-code.md line 3) |
| Sound: what plays when, the engine and tyre sound made live | 86,670 characters, 6 files | | the sums | the part that runs inside the browser's sound system | not known | sound/engine-worklet.js, tyre-worklet.js. No record of a sound made live in our Unreal |
| **Code that draws** | | | | | | |
| Street, houses, yard as shapes | 344,490 characters, 17 files. No model file exists | | either the code, or its result written out once as a model | | likely for the second way | world/kit.js, first lines and class Batch: it fills plain lists of points. Nobody has written them out. A street file of 52 parts did open in Unreal, 23 Sep (tools/ue/import_street.py; FINDINGS-to-2026-09-24.md line 143) |
| Surfaces, wet ground, mirrors, windows, sky, dents in the picture, smoke, glass, dirt, far town | 544,538 characters, 32 files | | | yes | likely | Written for the browser's library |
| Shader pieces inside those files | about 188,000 characters in 29 files; 19 changes to the library's own materials, 28 materials of its own | | | yes | likely | Counted tonight. Most of it: materials.js, cafe.js, ground.js, wash.js, damage.js. The dent formula also exists as plain sums (assets/car/README.md, crumple.js, class Crush), so that rule can be turned |
| Joining, menus, words on screen, pad | 95,217 characters, 4 files | | the order of a step (main.js line 1: 120 a second) | screens and pad input | likely | hud.js and main.js draw on a web page; input.js reads the browser's pad |
| **Models** | | | | | | |
| The minicab, outside and inside | 2 files, 13.9 MB, 244,000 triangles | | pictures to another format, perhaps | dents, lamps, glass, mirrors as materials | likely for the shape | Cars in this file type opened in Unreal (tools/ue/import_vehicles.py; each part arrives as its own mesh, FINDINGS line 143). Its pictures are WebP, and the inside refuses to open without them: no record of that in Unreal. The crash data on every point (`_CRASH`) is a private addition: not known |
| Parked cars, two drivers, loose bits | 8 files, 7.7 MB | | as above | as above | likely | same |
| Frank and six passers-by | 13 files, 86 MB (six are lighter doubles) | | join the parts | skin, hair and cloth materials | likely | They came out of Unreal: 33 MetaHumans have folders on his PC (UNREAL-IN-THE-BROWSER line 7), and the exports are kept (NOTES.md line 137). A person in this file type has opened there. It "imported 5/5 and stood nowhere", because the parts were separate meshes (FINDINGS line 165). Frank has 12 separate parts |
| **Movement clips** | 125 clips, 9.8 MB (six spare sets, 41 MB) | | likely to another file type | | likely | Same bone names as the MetaHuman body (assets/anims/README.md, "On another skeleton"). Clips came in by another file type before (tools/ue/import_anim.py; A-people.md line 28). A file with clips and no body: not known |
| **Pictures** | | | | | | |
| 44 wall and 10 ground surfaces, signs, trees | 7 files, 275 MB | no | yes, back to ordinary pictures, or take the originals | | likely | They are packed for the graphics card (materials.js lines 74 to 84). The free originals are kept, 2 GB (NOTES.md line 137) |
| Sky and its reflection | 2 files, 19 MB | no | yes | | likely | world.js lines 27 to 28 |
| Number plates, cafe guests | 2 files, 2 MB | plates | the other | | likely | PNG and WebP |
| **Baked light** | 4 files, 96 MB: a light grid, ground shade, sun shadow | no | | yes | likely | Its own grid and its own reader (light.json, world/light.js). It belongs to these exact shapes |
| What can be seen from where | 1 file, 0.1 MB | no | | not needed in this form | likely | world/pvs.js |
| **Sounds** | 375 short ones, 9.8 MB; 3 long engine recordings, 5.4 MB | | yes, to WAV | | likely | Our Unreal took WAV files (tools/ue/import_sounds.py). These are OGG and FLAC |
| **Numbers** | | | | | | |
| handling.json | 1 file | **yes** | | | shown, with our module's own reader, outside Unreal | part 5 |
| The town as numbers: 174 solid things, 97 loose, 20 parked, walks, places | layout.js | | written out once as a data file, done tonight | | shown, outside Unreal | drives_layout.json |
| Clip data, people, signs, sounds, light | 15 files | | | | likely | same file type |
| **Tests** | about 30 test programs in tools/tests | | the ones about the car | the ones about the page | not known | Read, not turned |

**What our records say goes wrong with files that do open** (Unreal 5.8, September to November):
- The shine of a material came in twice too strong (NOTEBOOK.md line 175).
- Pictures came in uncompressed and without their small copies: about 358 MB for 50 small ones and some long boards (tools/ue/glb_texture_settings.py, first lines).
- One picture used by three materials became three (NOTEBOOK.md line 1286).

**Estimate for the rules not yet turned** (Frank, people, traffic, jobs): 846,227 characters at tonight's pace, tests included (127,000 in 42 minutes), is about 4.7 session hours. It is an estimate. These rules lean on bones and clips, which tonight's did not, so it may well be more.

## 7. What this test does not show

- **Anything inside Unreal.** The C++ was never built or run there. How long it takes to hang the car, the walls and the eye on Unreal's own objects is not known.
- **The feel.** Same sums do not mean same feel. The time from thumb to picture, the picture rate, the light, the sound and the shaking of the pad all count. The browser runs 120 steps a second whatever the picture does. That has to be built again in Unreal.
- **A real thumb.** The drives came from small programs. Some steer badly on purpose. No recording of his hands was used.
- **The picture.** Nothing says how near Unreal's picture would come, or how long the surfaces, wet ground and light would take there. That is the largest unknown.
- **Any of the files.** No model, clip, picture or sound of this build was opened in Unreal. Every "likely" in the table is a reading of our older records, made with Unreal 5.8. 5.9 is out since 10 December.
- **People.** Their walking, falling, reaching for a door: not turned, not tested.
- **Traffic, doors, boxes in the hands, rescues of a stuck car, smoke, dents in the picture.**
- **The rest of LEDGER.** The long list of what the rules ask of Unreal (UNREAL-NEEDS.md, 12 expensive rows) is not made shorter by this.

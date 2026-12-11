# B1 rehearsal: the Labs menu and the walking lab

Job J12b, slice 1 of 1 taken (of at most 2). Built on a throwaway copy of origin/stage-1-build in `/home/claude/jobs/J12b`, branch lane-J12b, 11 December 2026. This is a rehearsal for a real builder, not the real step: the code here is evidence of where the step is easy, hard, missing or contradictory, and the notes below are the deliverable.

## What I built

A working walking lab on the game's own code:

- `data/labs.json`, a new data home for the five labs, the three walking drills (LAB-WALK-PACE, LAB-WALK-TURNS, LAB-WALK-ROOMS), their fixed starts, the four pace faces, the notes key and seven feel rows with their source labels. It carries the clock (120), sources and open points. A schema for it is added to `data/schemas.json`, and the spine index was regenerated (`src/game/spine_files.js`).
- `src/labs.js`: the Labs menu, start, Reset, the drill bar, notes, the tight room's door, and the lab's own keys. Escape leaves to the Labs menu, R resets, N opens the notes, T cycles the pace face (dry flags, wet flags, dry setts, wet setts), E uses the door in the tight room.
- `src/main.js`: a Labs entry on the title screen (after How the town watches), the lab hooks, a `lab` branch in the logic step (walking, footsteps and camera only; no story, no systems, no deeds, no autosave), a `lab` pad map (A uses, Y resets, B notes), and `control().movesFrank` true in a lab.
- `src/player.js`: the lab's keys get first refusal in `onKey`; the mouse and pointer lock work in a lab as in play.
- `src/audio.js`: footstep sounds named by surface and gait (`step.flagstone.walk`, `step.setts.run`, and so on), door sounds named `door.creak`, and every source named for the harness's `mix()`.
- `src/game/mapwalk.js`: `surfaceKindAt(x, y)`, which tells a carriageway, a pavement, a quay's setts, or the made ground apart.
- `src/index.html`: the drill bar.

Checks, all run in this copy:

- `node lane/checks/lab_data.mjs`: 19 passes, including the frozen data validator (0 failures in 291 files).
- `node lane/checks/lab_check.mjs DIST 1990`: 31 passes, covering the title entry by keys, the Labs menu and its five labs, all three drills starting at their fixed place, hour and weather, Reset, the same first 10 s twice on one seed and input, footsteps and a door heard by the harness's `mix()`, the tight room camera, a note kept and read after a reload, the whole menu and a drill by the stubbed pad, and no page errors.
- Determinism lint: 0 in 122 simulation files (`--root . --modules /home/claude/ready-start/node_modules`).

What is not built: the pad's opening button check; Doors and prompts; Camera re-centre; the 100 ms answer measure; the friends' build flag; the account database; the real footstep and door sound files.

## What was hard and why

1. **The lab is a fourth phase.** The game knows `title`, `play` and `end`. A lab must give Frank his feet and the camera their turn while the story, the systems, the deeds, the traffic and the week's autosave stay out. Every gate that says "only in play" has to learn `lab`: `movesFrank` in the door's `control()`, the logic step, `onKey`, the mouse look, pointer lock, the pad's button map, and the footsteps. One missed gate is a drill that does not move or a week that saves itself from a lab. This is the most likely place for a real builder to lose a slice.
2. **Starting from the game's own town.** The cheapest honest start is `freshTraffic(); newWeek(); gameLoaded();` and then to fix the hour, weather, wetness, place and camera and set the phase. That gives the drill the game's own streets, rooms, collision and camera. It also resets the week in memory, so a player who reaches a lab from anywhere but the title would lose the unsaved week; from the title this is safe, because the autosave is on disk.
3. **Reset means the world, not only Frank.** "Reset gives the same start" reads at first as putting him back at the mark. To make the first 10 s the same twice, Reset also has to reinstall the drill's seed (`installClock(seed)`) and rebuild the week from it. Done this way, two runs on one launch and one input compare exactly.
4. **The harness only reads what the game marks.** `screen()` reads words only where the game sets `data-door` (`panel`, `title`, `prompt`, `key`). An unmarked drill bar and an unmarked Labs panel are invisible to every driver and oracle. The title menu itself is still unreadable to `screen()`, so a driver has no honest way to find the Labs entry except counting arrow presses. That is a harness or UI gap the verifier will meet at B1.
5. **Sound naming and the stepped clock.** `mix()` reads each audio source's own name and real energy. The game's sounds had no names; naming them was small, but held sounds (asked for inside a logic step and made after it) need the name captured with the closure, or they come out `unnamed`. Also, the harness samples in real time while the stepped door ticks instantly, so a check must wait a little real time after a tick before it reads `mix()`; without the wait a door that was made is not yet seen.
6. **Footsteps were silent in a lab.** Footstep loudness was the noise reach in metres over ten, and the noise system does not run in a lab, so every step was asked for at nought. I raised the floor to 0.3 for all footsteps, which is a general change and needs a decision line: his own steps should be audible to him whatever the world's reach says.

## What was missing

- **C6 and C7.** My copy is stage-1-build, so C5 is in it and C6 (wet streets) and C7 (night) are not. The wet faces set `weather.wet` correctly (dry is the town's damp floor, 0.4; wet is 1.0), but whether wet flags and setts look wet is C6's work (`src/render/wet.js` and the material wet rows). A wet drill in this copy will be dry to the eye. B1 needs C6 green before its wet faces mean anything, and C7 if a night drill is added.
- **The sound files.** `data/sounds.json` names 40 step files and the door files; none are in this copy. The page's own synthesis stands in, and `mix()` hears it, but 5.5.1 and 5.5.2 are not done until the files are wired. The block's finish asks only for footsteps and doors heard by `mix()`, which the synthesis meets.
- **A build flag.** 6.11.1 says the Labs menu shows in his builds and on the labs page, hidden from the friends' build and the release, and that a build flag sets it. No flag exists in the code. `labsVisible()` returns true for now. The decision note of 2 Dec says the friends'-build question was still open; the 7 Dec ruling settled what should happen, not how the flag is made.
- **An account database.** Notes are kept in browser storage only; the build has no account database to write beside it.
- **A lab read for drivers.** The door's `read()` reports an indoor room only for the prototype's rooms; in the map's room it says `indoorsRoomId: null` and the zone name instead. My check read `G` directly, which a driver may not do. The verifier needs either a read of the drill (id, face, room) or a way to see it in `screen()`.

## What the block leaves unclear or contradicts

1. **How many drills B1 builds.** 6.11.2 lists five drills: Pace, Turns, Tight rooms, Doors and prompts, Camera re-centre, and opens with the pad's button check. The B1 Builds line names only three LAB rows. I built the three named drills and left the other two and the button check out. If 6.11.2 is the standard, B1 is under-scoped by two drills and a check.
2. **"Each drill whole by keys and by stubbed pad."** This could mean the three LAB drills or all five of 6.11.2. I proved the three by pad, not the other two.
3. **The menu lists five labs, but one is built.** 6.11.1 says the menu lists five. Showing four empty labs is honest but invites a player to press them. I showed them marked "not built yet"; a real builder should decide this with the advisor.
4. **The opening button check has nowhere to live in the current pad path.** In a menu the pad's presses are consumed by the title and panel handling before any button check sees them. Building it needs a hook in `padStep` that hands every pressed button to the open page, or a lab phase that is not a menu. That is a design choice, not a detail.
5. **The pad's lab bindings are undefined.** The verb book has no lab reset or notes rows. I chose Y reset, B notes, A use. These need a home in the verb book or a decision line.
6. **Pause, notes and leaving are three things; 6.11.1 names a pause page.** "The drill's pause opens a page listing its feel rows" and notes are a separate box. I folded the feel rows into the notes page and made Escape leave the drill. A real builder should give pause, notes and leave separate roads; otherwise a player cannot pause without leaving.
7. **Dry is 0.4, not 0.** The town's dry overcast carries a damp floor (`light-weather.json`, wetness 0.4), so "dry flags" are damp flags. The four pace faces are dry flags, wet flags, dry setts, wet setts, but "dry" is the damp floor. This is a real data fact the drill text hides.
8. **Slow walk is 0.9 m/s in the tune, 1.2 in 6.11.2.** 6.11.2 names CS-12's crouched 1.2 m/s beside walking 1.6. The tune's slow walk is 0.9, and crouch is a B7 verb. The pace drill uses the verb book's 0.9; the blueprint's 1.2 belongs to a crouch the walking lab does not yet have.
9. **Which camera row a room uses.** 6.11.2's tight rooms is "the room camera row". The game's map rooms reuse a boom with `cam.dist` 6.4 and a room pitch, but I found no clear owner of a "room row" in `tune.json` beyond `cam.room.*`. The finish's standard is 5.8.1's street camera, which is a different rig. The verifier will have to say which row and frame count the tight rooms drill is judged by.
10. **"A small built place."** The blueprint says each lab is a small built place. I reused the town's own Quay pavement and Mickey's office, which is cheaper and keeps the same code and data. A purpose-built set would be more controllable but is more art, and the block does not give one.

## Where it collided with existing code

- `phase`: `player.js` (`onKey`, mouse look, pointer lock), `main.js` (logic, pad, control), `audio.js` (footsteps). `saveNow()` already ignores anything but `play` and `end`, which is the behaviour a lab wants.
- The read of an indoor room: `hook.js` reads `ROOMS[t.space]`, the prototype rooms, so a map room reads as the street. A tight rooms oracle cannot use `indoorsRoomId`.
- `cameraInside()` returns false for any room (`if (G.tom.space !== 'street') return false`), so the game's own camera check does not cover the tight room. The rehearsal sampled the harness camera against the room outline instead.
- The week HUD (docket, money, objective, eyes) still draws over a drill; the lab bar sits above it. A lab should hide or replace the week's paper.
- The title menu's panel focus starts on the button marked `data-focus`, which in the Labs panel is Back, so the first Enter after opening leaves rather than starts a drill. A driver must move up or down first.
- `newWeek()` sets the story objective and `phase: 'play'`; both must be overridden immediately after it in a lab.

## How many real slices

Three slices, and the third is not padding: (1) the menu, phase, reset, notes and the three drills with their checks; (2) the pad button check and the two remaining drills of 6.11.2, with the 100 ms measure; (3) the sound work of 5.5.1 and 5.5.2 properly, with the files, surfaces, gaits and door latches, and the harness naming. If the advisor scopes B1 to the three LAB rows and the finish line as written, two slices can pass it; the planned 0.9 to 1.4 hours is optimistic for the whole block, and 2.5 to 4 hours is the honest range. The attempt's four-slice cap is enough only if the sound files are not owed.

## Advice for the real builder, most useful first

1. Start with the phase, not the menu. Add `lab` to the door's `movesFrank`, the logic step, `onKey`, the mouse, the pad and the footsteps in one pass, and write a probe that walks Frank in a lab before you write any UI. Every later fault is easier to see with him moving.
2. Mark every word a driver must see with `data-door` (`panel`, `title`, `prompt`, `key`) as you write it. Do not leave it to the verifier: an unmarked drill bar makes the step unjudgeable. The title is still unreadable; if you can mark the title menu without disturbing A4's driver, do.
3. Make Reset rebuild the world from the drill's seed, not just Frank's position. The finish's "same first 10 s twice" will not pass otherwise, and a seed captured at the start and reinstalled on Reset is the whole trick.
4. Fix the footstep loudness as a general rule, not a lab rule (`loudness is the reach` made a lab silent), and name audio sources in `tone` and `burst` so held sounds keep their names. A rule written only for a lab is a fault, and the finish's `mix()` line catches both.
5. Treat C6 as a dependency for the wet faces and say so in the hand-off; do not spend a slice trying to make wet flags look wet in a copy without C6.
6. Build the pad button check before the drills, because it changes where the pad's presses go. A `G.hooks.padCheck(i)` called for every held or pressed button before the menu consumes the press is the smallest road that works.
7. Keep the three labs that are not built visible but clearly marked, or hide them behind a flag; either way write the choice in a decision line.
8. Give pause, notes and leave separate keys and pages, as 6.11.1 describes. Escape leaving the drill is cheap but wrong once a player wants to pause and keep playing.
9. For the tight rooms, decide early which camera row the drill judges. The street camera's 86 degrees and 3.1 m are not the room's rig, and the game's own `cameraInside()` does not look at rooms.
10. Read the block's Builds line as the truth about scope and put the rest of 6.11.2 in the hand-off's open items; the advisor can then move Doors and prompts and Camera re-centre to another step or widen B1 before you burn a slice on them.

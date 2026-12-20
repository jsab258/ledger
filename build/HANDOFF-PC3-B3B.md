# PC3 hand-off: B3b, the screen for his pad and his eye

Branch pc3/b3b, from origin/stage-1-build (e99f2f1f), 19 December 2026. Worked alone in a cloud session, no API
key used: every check that needs one is left to the build.

## 1. The oracles, before and after

Thirteen oracles in test/oracles/B3b/, one for each point of B3b's Finish and Also; the README there names each
one's source line. "Before" is origin/stage-1-build's head (build 5e6597ead00f) with the ready-made start; "after"
is this branch's final build (d3e10c0d4e6c, commit 5ae6ca8a). Both seeds, 1990 and 20261207, unless the oracle reads
no game. Every "after" was also green on the build before the last fix (62f156d06f33); the last fix (section 3) was
followed by a full run of all thirteen again.

| Oracle | What it asks | Before (1990 / 20261207) | After (1990 / 20261207) |
|---|---|---|---|
| O1 | the tester finds no wrong button names in any lab | walk 34 texts, drive 7, b3 702 sightings / walk 34, drive 7, b3 20 texts | 0 in every lab (drive, walk, b3) / 0 in every lab; one drive reading set aside on each seed (see below) |
| O2 | the tester's never-say lists find nothing on screen | walk 1 (dots on the title plate and the talk's Ledger box), drive 0, b3 0 / the same | 0 / 0 |
| O3 | no words over words, off screen or out of their box | walk: the prompt over the talk note; drive: the prompt over the lab's page; b3 0 / the same | 0 / 0 |
| O4 | one control table from the verb book; every act has a key and a pad button, none twice in a context | no table (the book itself sound: a guard) / the same | 72 rows, 48 acts bound, 0 faults / the same |
| O5 | on a DualSense, every screen of the route names only PlayStation controls | 29 of 39 screens wrong / 29 of 39 | 0 of 39 / 0 of 39 |
| O6 | on the keys, no screen names a pad control | 0 of 39 (a guard) / 0 of 39 | 0 of 39 / 0 of 39 |
| O7 | each named control does its act (13 acts, pad) | 5 of 14 worked, and those by Xbox names / the same | 13 of 13, all named the PlayStation way / the same |
| O8 | pad or key input renames everything by the next frame, open pages and banners too | the cab prompt stayed "E", the banner "Reset [F4] / pad RB" / the same | both ways, by the next frame, the drill list open too / the same |
| O9 | a DualSense, DualShock 4 or Sony pad gets PlayStation names; another pad the book's | every pad: "E" and "pad RB" / the same | the three PlayStation ids: Triangle and R1; an Xbox pad: Y and RB / the same (see below) |
| O10 | every menu, box and setting by pad alone | Settings: 21 of 34 changed (no list or slider moved), opening shot not skipped, Back from pause Settings left the pause, Save not reached / the same | Settings 34 of 34 from the title and from pause, every pause item, a slot saved, back to the pause, resumed / the same |
| O11 | the title is New game or Continue, Load, Labs, Settings, Credits, Quit | nine items including How the town watches, Subtitles, Design notes, Source and files / the same | New game, Labs, Settings, Credits, Quit; with a save Continue, New game, Load game, Labs, Settings, Credits, Quit / the same |
| O12 | no dots between words, dashes or AI words in src/ and data/ text | 115 (15 AI words, 95 dots, 5 dashes) | 0 |
| O13 | no control name typed by hand into text or data | 66 | 0 |

O1 to O3 are the tester's full lists (not the quick ones) on the final build. The one reading set aside on each seed:
the tester's cab check, playing "on the keyboard", reads the Get out prompt before its first key press, straight after
getting in by pad; the prompt then names Triangle, the pad being the device last used, which is what B3b asks. The
oracle reads the tester's replay to see that the pad was the last thing pressed, lists the reading and does not count
it (test/oracles/B3b/README.md, "Changed after the red commit"). Every other report counts.

O9 on the final build: in the full run, seed 20261207's first two Sony pads still showed F and F4. The game reads the
pad once per drawn frame, and O9 moves the stick for two logic steps only; the machine was running two other
browsers at the time (load near 8 on 4 cores) and drew no frame in between. Run alone straight after, O9 passed on
both seeds, all four pads, as it did on both seeds on the build before. Named here, not hidden: a check that holds the
stick a few frames would not depend on the machine.

## 2. What changed

- One control table (src/controls.js), built from the verb book (data/verbs.json, unchanged). Each act's key and pad
  button come from its row, the pad read by position (A as Cross, B as Circle, X as Square, Y as Triangle, LB as L1,
  RB as R1, LT as L2, RT as R2, View as Create, Menu as Options). Keys, mouse and pad all reach acts through it.
- Every control name on screen comes from that table and names the device last used: PlayStation glyphs and names
  for a pad whose id says DualSense, DualShock, Sony or 054c; the book's names for another pad; keys on the keyboard.
  A change of device renames everything on screen at once, open pages and banners included. The pad takes the names
  back only when it changes (a press, a release, a stick moved), so a stick merely held while a key is pressed leaves
  the keys' names up.
- Prompts, lab banners and drill cues (with pad wording where the pad does it another way: a light touch of the stick,
  a click of L3), the talk help, the Ledger's tabs and footer, the pick, the fight's ladder, first hints, objectives
  and messages now carry acts, not typed keys.
- The verb book's foot acts that had no pad button in the game now have one: the watch (D-pad left), the torch
  (D-pad left held), stand about (D-pad down), wait (D-pad down held), the paper map (Create, which also puts it
  away), Pauline says the way again (D-pad left in the cab), street manners (in the pick beside a person).
- Menus by pad: the D-pad moves, Cross takes, Circle backs out, the D-pad's left and right change the list or slider
  in hand; a page opened from the pause menu goes back to it; the opening shot is skipped by Cross. Every setting
  shows where the pad is, once the D-pad has moved.
- The title: New game or Continue, Load, Labs, Settings, Credits, Quit. How the town watches, Subtitles, Design notes
  and Source and files are gone; the pause menu has How things stand in place of How the town watches, and the keys.
- Wording: every dot between words (signs, the title plate, the Pilot's masthead, the save line) rewritten with commas;
  the dashes and every "quietly" (and the other AI words) rewritten; the credits, Labs and Driving yard pages lose
  developer wording.
- From the helper's look: prompts hide behind open pages, talks and the pick's list; the one-time save line no longer
  prints over a talk's subtitles; a paused drill's page starts below the lab banner; control names in text read as
  key caps on one line.
- After B3f's O17: the lab banner with no drill cue keeps its Reset apart by a space, not a full stop (section 3).
- B1's re-centre driver (test/drivers/lab-walking/recentre.mjs) now reads the cue for either device: the cue names
  R3 on a pad, where it used to say "press H" to everyone.

## 3. Regression

Every earlier step's oracles, both seeds (1990 and 20261207), on the final build d3e10c0d4e6c. Run logs and result
files stay outside the repository.

| Step | Result | Same as the head? |
|---|---|---|
| B1 | O1 to O6 pass | yes, all pass there too |
| B2 | O1 to O4 pass; O5, O6, O7 fail | the three fail the same way on the head (e99f2f1f, build 5e6597ead00f), checked there: O5 "judge owed: no verdicts record (B2_LOOK_VERDICTS)", O6 "judge owed: no fresh reviewer record (B2_AX11_VERDICTS)", both needing a key or a reviewer's record; O7 the cab's numbers and camera not the study's (chaseCamUsed in src/cabcam.js) |
| B3 | O1 to O7 pass | yes |
| B2f | all 17 pass (O1, O2, O3, O4, O4b, O5, O5b, O5c, O6, O7, O8, O8b, O9, O10, O11, O12, O13) | yes |
| B3f | all 19 pass (O1 to O19), its six lab runs (walk, drive, b3 on each seed) made fresh on this build | O17 measured on the head too: it passes there, on both seeds; the rest were not rerun on the head |

B1's re-centre driver was widened to read the cue for either device (section 2); B1's O2 failed by pad before that
and passes after, the game unchanged in between.

B3f found one fault of B3b's own on the build before the last fix (62f156d06f33): O17 ("no sentence ending in a gap
on a notice") failed on both seeds. With no drill cue the lab banner read "Driving yard. Reset: F4", and the game's
screen reader, taking the title off the front, was left with ". Reset: F4". The head's banner ("Driving yard"
then a dash) passed it. The fix (commit 5ae6ca8a, src/labs.js): a space and a margin stand in for the full stop.
O17 then passed on both seeds, and every check in this section and sections 1 and 4 was run again on the fixed
build.

## 4. The tester

The tester from origin/pc2/playtest-feel (production/lane/playtest, c2b7ccbf), machine checks only (--no-model),
keyframes on, seed 1990, on the final build d3e10c0d4e6c. The head's results are the ones already made on build
5e6597ead00f, seed 1990 (jsab258/ledger-reading, playtests/2026-12-19-head-5e6597ead00f). Run folders stay outside
the repository.

| Lab | Head (5e6597ead00f) | B3b (d3e10c0d4e6c) |
|---|---|---|
| walk | NOT YET, 5: wrong buttons 2,682 times in 38 texts; never-say 179 ("FROM THE LEDGER · F2 UNFOLDS"); words over words 383; the page crashed twice (Turns, Camera re-centre) | GOOD TO PLAY, 0 faults; every script ran through |
| drive | NOT YET, 4: the cab's drawn height jumped 0.76 m once (Edges); wrong buttons 2,395 (the yard banner's "Reset [F4] / pad RB" on the pad); words over words 28 ("AGet out" over the yard page); could not get back in on a slope by keyboard once | NOT YET, 2: the same height jump of 0.76 m once in Edges; one wrong-buttons reading (below) |
| b3 | NOT YET, 1: wrong buttons 870 times in 20 texts | GOOD TO PLAY, 0 faults |

New against the head: none. Already there: the cab's height jump in the Edges drill (B2f's ground, not B3b's).
Gone: every wrong-buttons, never-say and words-over-words report; the walk's two crashes (on that machine's software
graphics; this run's own replays show none); the slope get-in.

The one wrong-buttons reading on the drive is the cab check's: playing "on the keyboard", it reads the Get out prompt
before its first key press, straight after getting in and out by pad (its replay: Cross pressed at step 203, then E
at 327, then F at 400). The prompt named Triangle because the pad was the last thing used, which is what B3b asks;
the tester's reading comes before the keyboard has been touched.

On the build before the last fix (62f156d06f33) the walk gave GOOD TO PLAY too (one script, Pace, stopped on a
30-second screenshot timeout while the machine drew frames up to 9 seconds apart; it ran through on the final build);
the drive and b3 runs there were stopped unfinished for the rerun.

## 5. The helper's look

One fresh helper looked at 39 screens at 1280 by 720 and six of them at 1920 by 1080, as a demanding player with a
PS5 pad, with the brief's exact task.

Fixed: lists, sliders and tick boxes in Settings showed no focus; the prompt showed through behind the pick's list;
the save line printed over June's subtitle in a talk (unreadable); the lab banner covered a paused drill's first
line; "D-pad up" broke across two lines of a hint; the pick's help was small; control names in the talk help and the
Ledger's footer were pale; "Show key prompts" (now "Show control prompts"); "Assists (each changes only its own
thing)"; the credits' "built in one sitting by Claude as a design testbed"; the Labs and Driving yard pages' wording;
the paused drill page's code names ("ledger.notes.LAB-WALK-PACE") and its "its feel rows, each with its source
label"; "Drive toward" (now "towards"); "Drive off, the police car behind".

Second look, on the build before the last fix (62f156d06f33, which differs from the final build only in the lab
banner with no cue): the same 39 screens at 1280 by 720 and six at 1920 by 1080, the same task, a fresh helper.
Nothing in it is a wrong control name, a dot, a dash or words over words; no code was changed for it.
What it named, all outside B3b's Finish or his to rule:

- Menus: the title has no line saying which buttons do what, and its "Read the menus aloud?" offer sits apart from
  the list (the D-pad does reach it); Settings shows browser lists, sliders and tick boxes, and no row is lit when
  the page opens (the lit row appears once the D-pad moves); "Mouse sensitivity" but no look speed for the stick;
  "Touch controls" on a PC game; Settings and Credits run below the screen's foot with nothing saying they scroll.
- Labs: the pad check's line about Chrome and Edge reads as developer text; no drill button is lit when the lab
  opens; the lab list's "A person, a door and a stair" against the drill banner's "A person and two doors"; the
  paused Pace page opens scrolled past its heading; the drill notes box needs a keyboard; the feel rows ("Input
  answer within 100 ms design value") read as tuning data; Reset is R1 in the yard and Triangle in the walking lab.
- Prompts: two or three acts joined by slashes under one Cross ("Talk to Sheila Dunn / Leave Mickey's office, the
  front room by the street door"), "to The stair hall", "(kettle, the tin)"; the Doors banner reads like a spec; the
  Handbrake and Quay edge drills do not name the handbrake or the brake in their first goal; the Chase shows no
  police car in its first picture.
- The town: the opening letter's picture shows no letter; "The game saves itself after every deed. A deed done
  stays done." stays up; the pause heading reads "MICKEY'S CARS"; "Report the last line heard" in the pause reads as
  a tool; street prompts with nobody in view.
- Talk and the Ledger: two rows look chosen at once in the talk; Report a line has no pad button in the help; own
  words need typing; the Ledger shows "Source: event N", an unclosed quote, a line starting "said to his face.",
  Tom where Frank is meant, and its last entry cut at 1080.
- The fight: June refuses the front up in the picture, so no fight prompt was ever on screen; the strike rung shows
  only the walking line; "No. Not her. Not with your hands." shows twice, stacked.

Six screens from the final build, at 1280 by 720, are in build/diag/ (b3b-title-pad.jpg, b3b-settings-pad.jpg,
b3b-doors-pad.jpg, b3b-cab-pad.jpg, b3b-talk-pad.jpg, b3b-ledger-pad.jpg); they were taken on 62f156d06f33, which
differs from the final build only in the lab banner with no cue.

## 6. Left, with why

- B2's O5, O6 and O7 fail on this branch exactly as on the head: O5 and O6 want judge records (B2_LOOK_VERDICTS,
  B2_AX11_VERDICTS) that need an API key or a fresh reviewer's record, and O7 finds the cab's camera and numbers not
  yet the study's own (chaseCamUsed in src/cabcam.js). They are B2's, not B3b's.
- No model judge ran anywhere (no key in this session): the tester's "Left to the judge" pictures wait for the build's
  own run with a key.
- The tester's cab check reads the Get out prompt "on the keyboard" straight after getting in by pad, before its first
  key press, so it sees Triangle and reports wrong buttons. On this branch that is the right name (the pad was the
  last thing used). B3b's O1 sets it aside by the replay; B3f does not count it. A change to the tester (press a key
  before reading) would end it; the tester is pc2's, so it is not changed here.
- In Settings no row is lit when the page opens by pad; the light comes with the first D-pad press. Lighting the first
  row on open changes how the pad walks the page after every check was run, so it is left for his look.
- Everything in the helper's second look above.

## 7. The builder's minutes and slices

Clock times UTC, 19 December into 20 December, from the commits and the run files. Machine time waiting on runs counts in its slice.

| Slice | From | To | Minutes | What |
|---|---|---|---|---|
| 1 | 08:50 | 10:09 | 79 | the head built with the ready-made start; thirteen oracles written; red on both seeds; "B3b tests red" |
| 2 | 10:09 | 11:37 | 88 | the build: the control table, names by device, menus by pad, the title, the wording |
| 3 | 11:37 | 12:13 | 36 | the first helper's look (about two minutes of it) and its fixes |
| 4 | 12:13 | 13:15 | 62 | B3b's oracles again on both seeds; the README's changes after red |
| 5 | 13:15 | 15:30 | 135 | the final round: B3b both seeds with the full tester lists; B1, B2, B3, B2f; B3f's seed 1990 |
| stop | 15:30 | 19:19 | | the session's machine stopped; nothing ran |
| 6 | 19:19 | 20:48 | 89 | B3f's seed 20261207; the AI tester on B3b; the head's tester results read from ledger-reading; the second helper's look (99 seconds); B3f's O17 found failing |
| 7 | 20:48 | 02:35 | 347 | the O17 fix (about 15 minutes); every check and the tester again on the fixed build, in two streams; O9 alone again; O17 on the head; this hand-off |

836 minutes of slices in all (13 hours 56 minutes), most of it machine time on the tester's runs (each lab run takes 15 to 50
minutes on this machine's software graphics). The builder's own hands-on work was slices 1 to 3, the O17 fix and the
hand-off: about 4 hours, an estimate (slices 1 to 3 alone are 203 minutes).

B3b built, ready for its check

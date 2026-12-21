# A6 oracles: Saving and loading

Written by the verifier opening A6 (run hb-20261209-1743-verify, 9 December 2026), from STAGE-1-PROMPT heading 5 A6
(Builds 6.4 7.8 AX-04 AX-06 AX-07 AX-09 8.11.3 D35 TP-04 TP-06.5 R18 R23; Reads 6.7 7.13, TECH-PLAN 4; Proves S01's
core, saved and continued; Finish; Routes P R; Records the save at version 5 with content versions, district keys and
the seed, converter from 4), the parts by part.py and data/ui-text.json's menus and permanence lines.
Read-only to the builder from "A6 tests red" on (BUILD-METHOD 4.4).

Mark: first, Fable. Checked: the first-save notice, the pause menu's focus and Resume by one press, and the save's
content versions, district keys and seed are capabilities the build has not made (the save itself, version 5 and the
converter from 4 stand since A1).

Run: `node test/oracles/A6/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]`. Two seeds,
1990 and 20261207, on the stepped clock (60 logic steps a real second). Four runs a seed (a6lib.mjs): old (a version
4 save put in the browser's storage before the page loads; and a version 3 one), first (New game and 200 s of play),
and core twice (S01's core by the frozen test/drivers/S01/walk.mjs to Mickey's door, then ten minutes unbroken, or Esc,
Quit to the title, the page closed as a player quits, a fresh page opened with the game's storage on the same seed,
Continue from its title and the same ten minutes). --route is the verifier's second route at check 3, applied by
harness/perturb.mjs under the walk alone (P pad for keys; R a reload inside the walk, mark between steps 1,300 and
2,000), the same on both core runs of a seed, untold.

## What the builder owes these oracles

- Menus worked by keys: ArrowDown and ArrowUp move the focus, Enter takes the focused item; the focused item is
  document.activeElement or the element marked aria-selected="true" (AX-06 "the focused item is always visible"),
  on the title (also after Quit to the title) and in the pause menu. The words are data/ui-text.json's: the pause
  menu's first item "Resume" with the default focus (menu.pause.resume), "Quit to the title" (menu.pause.title); the
  title's "Continue" (menu.title; "Continue: Monday" reads as Continue).
- Esc in play pauses (control() says paused) within 6 steps; Enter on the focused Resume gives control back
  (paused false, movesFrank true) within 6 steps, and W then moves Frank.
- The first save after New game shows the words "The game saves itself after every deed." (permanence.autosave),
  once: shown at or after the first save, gone before the second, never shown again in 200 s.
- The game's own save, in the browser's storage under ledger.save.v5 (src/saving.js's key at the opening): v the game's own version, 5 or later; a
  field content, an object naming each data file with its version (a non-empty string or number each); a field
  districts with the districts present (keys, non-empty); a field seed equal to the launch seed; under 200,000
  characters.
- Quit to the title saves into the browser's storage (AX-07 "quitting saves"); Continue on a fresh page's title loads
  that save.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 (regression guard) | a version 4 save in storage: the title offers Continue; Continue gives control within 2,400 steps; Frank at the save's place within 0.5 m; the game's next save is version 5 at or after the saved minute; a version 3 save is refused (no Continue); FAULTS and page errors 0 | A6 Finish "a version 4 save converts"; Records "converter from 4"; 8.11.3 ("a converter ...; version 4 and older refused" read with the Records line: from 4 converts, older refused); R23 |
| O2 (regression guard) | the unbroken and the continued run (quit to the title, page closed, reopened with the storage) read the same world record (A1's worldRecord, every 600 steps over 36,000 steps, ten real minutes) from the moment of the save; Continue gives control; FAULTS and page errors 0 | A6 Finish "S01's core saved mid-way, quit and Continued gives the same next ten minutes as an unbroken run"; 8.11.3 ("the same next 10 minutes"); R18; AX-07 (quitting saves) |
| O3 | over 200 s from New game read each second: at least two saves; the notice shown in one unbroken span, from the first save, gone before the second | A6 Finish "the first save says once that the game saves itself"; permanence.autosave (AX-07, 7.8); 8.11.3 (autosave every 75 s) |
| O4 | Esc pauses within 6 steps; the focused item reads Resume; one Enter resumes within 6 steps; W moves Frank more than 0.005 m in 6 steps | A6 Finish "Esc pauses, Resume is one press"; menu.pause.resume (default focus); AX-06; 1.1.1 ER-INPUT-01 |
| O5 | the save after 200 s: v the game's own version (5 or later), content non-empty with every value a version, districts non-empty, seed the launch seed, under 200,000 characters | A6 Records; 8.11.3 depth audit (each data file's version, the districts present) and standard (200,000); R18 (the run's one seed held in the save) |

The fixture: fixtures/save-v4.json is the head's own version 5 save (build 68db394671b9, seed 1990, after control at
game minute 936, Frank at the landing) with what version 5 added taken out (people, clock, traffic; src/save_convert.js
4 to 5) and v set to 4: a version 4 save as the converter reads it. It is in the map's frame, so it does not test the
pre-A4 coordinates (A4's carried line: old pre-A4 saves hold prototype coordinates with no converter). O1 makes the
version 3 save from the same file with v 3.

Not checked here, and why: AX-07's eight slots with pictures, three rotating autosaves and the 100 interrupted writes,
AX-04's sliders, AX-09's narration and the save size at week 7 are in Builds but not in A6's Finish line (the gates
and the later steps read them; the 200,000 cap is checked on day one only); D35's short opening on later new games
has no read yet.

## Red at the opening, and calibration (9 Dec, hb-20261209-1743-verify)

On stage-1-build's head at A5 green (fc8b6909c, build 68db394671b9, the ready-made start matching its manifest), both
seeds alike:
- O1 passes, kept as a regression guard: Continue focused after one ArrowDown ("CONTINUE: MONDAY"), control at step 44,
  Frank 0 m from the saved place, the next save version 5 at minute 973.5 against the saved 936; the version 3 save
  offers no Continue; page errors 0.
- O2 passes, kept as a regression guard: the continued run's ten minutes are the unbroken run's (records of 245,748 and
  245,788 characters on seeds 1990 and 20261207, identical), and under the routes by pick (P on 1990, R on 20261207,
  mark 1499, both applied) the same. Calibrated against a planted load fault (the stored save's people and clock taken
  out before the fresh page loads): red, first difference at character 447. The first form of O2, which continued on the
  same page after Quit to the title, passed even with that fault (the game resumed from memory, not from storage), so O2
  closes the page; that form is not kept. A drift of 60 steps at Continue is not seen at a reading every 600 steps
  (people's places change on the minute); O2 judges what a load gets wrong, not the step count.
- O3 red: saves at seconds 0, 75 and 150 (8.11.3's 75 s, measured), the notice never shown. The read hears: a planted
  page element with the words at the first save was read (shown from second 0, one span).
- O4 red: Esc paused at step 1; the focused item read empty (no default focus on Resume), and Enter left the game paused
  (control() paused true after 6 steps). The read hears real focus (O1's "CONTINUE: MONDAY").
- O5 red: the save (62,548 and 61,534 characters, v 5) holds no content, districts or seed field. With the three fields
  planted into the game's own save by a scratch page script, O5 passes, so its reads hear them.
Each red comes from a capability the build has not made (no notice, no menu focus or Resume by Enter, no content
versions, district keys or seed in the save), not from a threshold: the stepped clock gives the same counts on every
run.

Audit, 22 Dec 2026, hb-20261221-2357-verify (Claude Opus 5.6), on the builder's flag B-253 (B4): O1 and O5 read the save's
version as the literal 5. A6's Records line set version 5 as that step's own; STAGE-1-PROMPT heading 4 and 8.11.3 have a
step that adds a saved field bump the version and ship its converter, so a literal 5 fails every right bump (B-129, B-191
and B-209 kept an optional field at version 5 to avoid it). Both now ask that the save carry the game's own version
(src/save_convert.js SAVE_VERSION) and that it be 5 or later. Everything else they judge is as it was: a version 4 save
converts, a version 3 save is refused.

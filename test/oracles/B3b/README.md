# B3b oracles: the screen for his pad and his eye

Written from STAGE-1-PROMPT heading 5, B3b ("The screen for his pad and his eye: control names, menus by pad, the
title, no AI tells"): its Finish, its Also (his play of 17 Dec 12:20) and its Routes (P R, by pad and by keys). Each
oracle below names the line it comes from and takes its expected value from that line. Made red on stage-1-build's
head (e99f2f1f, build 5e6597ead00f) with the ready-made start, both seeds.

Run: `node test/oracles/B3b/run.mjs DIST [--out RESULT.json] [--seed N] [--only O4,O7] [--quick] [--from DIR]`. Two
seeds, 1990 and 20261207. Every command that runs it clears the keys first:
`env -u LEDGER_CLAUDE_KEY -u ANTHROPIC_API_KEY -u ANTHROPIC_AUTH_TOKEN -u CLAUDE_CODE_OAUTH_TOKEN`.

## How it plays

- O1 to O3 run the frozen AI playtester (B3f's copy, test/oracles/B3f/pt, from origin/pc2/playtest-feel at c2b7ccbf2
  with B3f's own amendment) with no model on all three labs (walk, drive, b3), at B3f's feel bands, and read its
  faults.json by fault kind. Its lists are checks/walk.txt and checks/drive.txt: the owner's full lists from
  production/lane/playtest/checks/ on pc2/playtest-feel, the never-say lines and the lines naming keys and buttons
  included (B2f and B3f set those apart for this step). --from DIR reads runs already made.
- O5 to O7 walk one route per device over every screen the Finish names (own.mjs, route()): the title, Settings,
  Credits, the Labs menu, the walking lab with its pad check, each walking drill (its banner, its door prompt, the
  pick, the re-centre cue, its pause), the Driving yard in and out of the cab, each driving drill and its Reset, the
  street on a new game (the letter, the opening shot, pause, pause Settings), a person in the street (talk prompt,
  talk, talk help, the Ledger, a front-up and the fight's prompts). By pad the route uses the door's stubbed pad
  (standard layout); by keys, the door's keyboard. Where a state is set up rather than played to (Tom put 1.1 m
  beside the nearest named person in the street, facing them), it goes through the game's test hook, named in
  own.mjs.
- A screen is read as a player sees it: the page's visible lines (body innerText) less the pad check's own page and
  the fault panel, and every drawn chip (kbd, and the prompt's key). lib.mjs screenFaults() names the words that
  fail: KEY_WORDS (a key in brackets, "press E", "hold W", Tab, Enter, Esc, Shift, Space, the arrows, the mouse, the
  number keys), XBOX_WORDS (A, B, X, Y as pad names, LB, RB, LT, RT, Start, Back, View, Menu), PAD_WORDS (the
  PlayStation glyphs and names, L1 to R3, the D-pad, the sticks, the touch pad), and a chip that is not a
  PlayStation name on a DualSense (PS_CHIP) or not a verb book name on another pad (VERB_BOOK_CHIP).

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | the tester finds no prompt-wrong-buttons in any lab, either seed | Finish: "by a stubbed DualSense ... draws no keyboard key and no Xbox name ... by keys the same screens draw no pad name"; "every named button does the act it names" |
| O2 | the tester finds no list-never-say in any lab (his never-say lines included) | Also (3): "the playtester's never-say lists (production/lane/playtest/checks/) find none of these on any screen the routes reach" |
| O3 | the tester finds no words-overlap, words-off-screen or words-spill in any lab | Finish: "judged: the glyphs read at 1280 by 720 and 1920 by 1080" (the machine half; B3f's README hands words-overlap to B3b) |
| O4 | a. the verb book has no faults by its own checker (production/lane/blueprint/verbs/build_keys.py faults(): every verb by key and pad, no two bindings on one press in a context); b. the game has one control table, window.LEDGER.controls, with a row for every verb book row, each named per device (name(id, 'ps' / 'other' / 'keys')), the DualSense name being the book's pad read by position (A as Cross, B as Circle, X as Square, Y as Triangle, LB as L1, RB as R1, LT as L2, RT as R2, View as Create, Menu as Options) and never an Xbox name; and bound() lists every act the game binds, each from a verb book row, each with a key and a pad control, no two acts on one press in one context | Finish: "one table built from the verb book gives each act its key and its pad button, and drives both the binding and every control name drawn on screen"; "every verb in the verb book has a key and a pad button, none twice in one context"; Reads: "read by position" |
| O5 | by a stubbed DualSense, every screen of the route (at least 20) draws no keyboard key and no Xbox name, and each chip it draws is a PlayStation name | Finish: "by a stubbed DualSense on the standard layout, every screen and state the routes reach (title, pause, Labs and each walking drill with its pad check, the Driving yard in and out of the cab, the street's prompts, talk, the Ledger, a fight's prompts) draws no keyboard key and no Xbox name, and each control name it draws is a PlayStation one" |
| O6 | by keys, the same screens draw no pad name | Finish: "by keys the same screens draw no pad name" |
| O7 | by pad, each named control on the route does its act: the door prompt goes in, the pick prompt opens the pick, the re-centre the cue names swings the camera, Get out gets him out, Get in gets him in, the Corners cue reads "hold R2", the banner's Reset puts the cab back, the opening shot skips by the pad, the talk prompt opens a talk, the talk help names Leave and its control leaves, the Ledger opens by the verb book's control and closes by the one its footer names, the Front up prompt fronts him up, the fight names walking away and its control ends it; at least ten acts, each named with a PlayStation name | Finish: "for every prompt drawn on a pad, pressing the button it names performs its act"; "Every act a key reaches has a pad button, and every named button does the act it names"; "Holds read as holds ("hold R2")"; Also (1): "every ... box ... by pad alone" |
| O8 | in the cab: keys, then the pad's stick, then a key: the prompt and the banner change device by the next frame, both ways; then the drill list open: the same on an open panel | Finish: "any pad input redraws every control name on screen, open panels and banners included, by the next frame, and any key or mouse input turns them back" |
| O9 | a pad whose id names a DualSense (054c, "DualSense"), a DualShock 4 (054c), "Sony", draws PlayStation names; an Xbox pad (045e) draws the verb book's names; the Get out chip in the cab is Triangle on the first and Y on the second | Finish: "A pad whose id names a DualSense, Sony or vendor 054c shows PlayStation names and glyphs ...; another pad shows the verb book's names (6.6, chosen 13c)" |
| O10 | by pad alone: Settings from the title, every control reached by the D-pad and each changed by the pad (and put back), Back to the title; Credits and back; New game, the letter read on by Cross, the opening shot skipped, Options pauses, every pause item reached, Settings from pause walked the same way, Save game opened and a slot saved, resume | Also (1): "every menu, box and setting is reached and changed by pad alone, Settings included (he could not work Settings with his pad)" |
| O11 | the title lists exactly [Continue], New game, [Load], Labs, Settings, Credits, Quit, fresh and with a save; "How the town watches" and "Subtitles" are on neither the title nor the pause menu; the bundle has no "Design notes" or "Source and files" | Also (2): "the title shows only what a player needs: New game or Continue, Load, Labs (his builds), Settings, Credits, Quit. "How the town watches" ... leaves the title ...; "Subtitles" ... goes ...; "Design notes" and "Source and files" ... leave the game" |
| O12 | a sweep of src/ and data/ text files (the town simulation's files that A2's goldens pin byte for byte set apart: never drawn, not B3b's): no dot between words (U+00B7), no em or en dash, no " -- ", none of the AI words (the humanizer skill's list, "quietly" first) | Also (3): "no dots between words (94 in src/ and data/ today ...), no em or en dashes, none of the humanizer skill's AI words ("quietly" 17 times today) ... a sweep of src/ and data/ finds none in any text a player can see" |
| O13 | a sweep of the string literals that hold words in src/'s scripts the game is built from (reached by import from src/main.js, build.mjs's entry) and of data/'s strings (the verb book and the key tables, the pad check's own page and source notes set apart; src/controls.js, the table itself, set apart) finds no control name typed by hand: no key in brackets, no "press E" or "hold W", no key by name, no pad button by name | Finish: "no control name is typed into text or data by hand, the text carries the act" |

## Red on the head

Both seeds, e99f2f1f, build 5e6597ead00f, the ready-made start. O1 to O3 from the tester's --quick runs (the same
scripts, fewer repeats); values are per lab.

| Oracle | Wants | Measured on the head, seed 1990 | Seed 20261207 | Red for |
|---|---|---|---|---|
| O1 | 0 prompt-wrong-buttons | walk: 34 texts ("Driving yard (a dash) Reset [F4] / pad RB"); drive: 7 texts; b3: 702 | walk: 34 texts; drive: 7 texts; b3: 20 texts (710 sightings) | the Xbox names and keys drawn on a pad (PAD_NAMES, the typed cues) |
| O2 | 0 list-never-say | walk: 1 ("MERIDIAN · ON THE HUMBER · OCTOBER 1990", "FROM THE LEDGER · F2 UNFOLDS"); drive: 0; b3: 0 | walk: 1, the same two; drive: 0; b3: 0 | dots between words on the title plate and the talk's Ledger box |
| O3 | 0 words-overlap / off-screen / spill | walk: words-overlap ("ATalk to Sheila Dunn" over "A note, once: when you talk f"); drive: words-overlap ("AGet out" over "Driving yardSix drills in the driving st"); b3: 0 | walk: words-overlap in 4 texts, the same; drive: words-overlap ("AGet in car two, by the driver's door" over the lab's page); b3: 0 | the prompt chip over the talk note and the lab's opening page |
| O4 | book: 0 faults; table: 0 faults | book: 0 faults (passes: kept as a regression guard); table: no window.LEDGER.controls | the same | no one control table |
| O5 | 0 faulty screens of at least 20 | 29 of 39 screens faulty: "Reset (R, or pad Y)", "hold Z and W", "Reset [R] / pad Y", "press E at the door", "Reset [F4] / pad RB", "Tab (pad LB)", "THE LEDGER [L]", chips "A" and "LB", "FROM THE LEDGER · F2 UNFOLDS", "Up, Down: choose. Enter: say it." | 29 of 39, the same | Xbox names and keys on a pad |
| O6 | 0 faulty screens of at least 20 | 0 of 39: passes, kept as a regression guard | 0 of 39 | (guard: by keys nothing names a pad today) |
| O7 | every act ok, at least ten, each named as on a DualSense | 5 of 14 acts work but by Xbox names (A, LB, RB); fail: the re-centre cue names "H" (no pad button), Get out "A" does not get him out (the cab has no A), so no Get in, the Corners cue "Accelerate: hold W" (no hold R2), the opening shot not skipped by Cross, talk help names no Leave, the Ledger does not open by D-pad up (the pad's Ledger is Create), its footer names no close, the fight names no walking away | the same 14, the same 9 fail | the pad's Get out, the Ledger's button, keys in the cues |
| O8 | both ways by the next frame, open panel too | in the cab the prompt stays "E" and the banner "Reset [F4] / pad RB" after the pad's stick | the same | no redraw of the banner; the cab prompt has no pad name |
| O9 | DualSense, DS4 and Sony ids: PlayStation names; Xbox id: book names | every id: chip "E", banner "Reset [F4] / pad RB" | the same | the pad's id is never read |
| O10 | every Settings control changed by pad, each menu by pad | Settings: 34 controls reached, 21 changed, 13 not (subSize, subBox, subSpeaker, layout, quality, bright, colourFilter, sens and five volumes: the selects and sliders); the opening shot not skipped by pad; back from pause Settings leaves the pause; Save game not reached | the same | selects and sliders do not move by pad |
| O11 | exactly the six (Continue, Load with a save) | fresh: New game, Labs, How the town watches, Subtitles, Settings, Design notes, Source and files, Credits, Quit; pause has "How the town watches, and the keys"; bundle has Design notes, Source and files | the same | the old prototype's items |
| O12 | 0 | 115: AI words 15 (src/cast.js, police.js, talk_lines.js, data/lines and others), dots 95 (letters-and-print.json 51, map.js 20, fight.js 6 and others), dashes 5 (labs.js 2, talk.js 2, ui-text.json 1) | the same (no seed) | the dots, dashes and AI words |
| O13 | 0 | 66 typed control names (design_notes.js, design_notes_text.js, labs.json, ui.js, fight.js, scenes.js and others) | the same (no seed) | control names typed into text |

## Guards

- O4's verb book half passes on the head: kept as a regression guard (the book must stay sound while the game reads
  it).
- O6 passes on the head on both seeds: kept as a regression guard (the keys must keep drawing no pad name when the
  pad names come in).

## Changed after the red commit

- O1 reads the tester's replay for one kind of report. The tester's cab check reads the Get out prompt "on the
  keyboard" before its first key press. When the replay shows that the last press before that reading was the pad's,
  the prompt rightly named the pad (B3b: every name is for the device last used), and the report is set aside: listed
  in the oracle's detail as setAside with that reason, never counted. Only a report of one sighting with its replay
  is read this way; anything else still counts. On the head no report of this kind exists (the head never draws a pad
  name), so the red values above are unchanged.
- O12 and O13 were settled before the red commit (the town simulation's pinned files set apart; only scripts the
  game is built from read); the values above are measured with them.
- O5's route can keep a picture of every screen it visits (B3B_SHOTS=DIR, B3B_SIZE=1920x1080) for the fresh helper's
  look; the pictures are a help and never part of a verdict.

# R11 review of FIXES.md (J13)

## C6 Wet streets and rain

1. **Drop.** J08a's problem is already mended by O1, which is the audit, so the problem is not real. The optional 5.12.1 text also says "A4a's four outdoor stands", while O1 walks the scene drawn at the landing stand. It would put a blueprint standard in conflict with the oracle for no gain.
2. **Drop.** C6's door already has `wet({brightSpell:true})`, so there is no problem. The extra Reads line is harmless but fixes nothing.
3. **Drop.** O2 measures the dry albedo itself, and the calibration shows it failing and passing. There is nothing to mend.
4. **Change.** The problem is real: C6 must not rebuild C5's grime layer. But "adds only the wet rows and checks the reflectances" is wrong. O2 fails on the head's own dry albedos (0.0208 and 0.1025), so C6 must bring the asphalt and paving materials to the figures O2 reads. Better text: "5.3.2's browser form (grime, contact darkening, baker) is 5.12.5, built at C5; C6 builds no grime. C6 adds 5.12.1's wet rows and brings 5.3.2's asphalt and paving albedos to the wet reflectances C6-O2 reads."
5. **Keep.** 5.3.4's status is outside (Unreal), and the glass wet row (0, 1, 0, 0) is the only part O1 tests. The COVERAGE row for 5.3.4 must be read to match the new line.

## C7 Night and air

1. **Keep.** The problem is real: 5.4.2's floor covers only the 5 m disc, and "readable" has no bar. A fresh reviewer's yes at A4a's own stands adds a check and weakens nothing.
2. **Drop.** The plan and the coverage row already split TP-06.3 between C7 and C1b. No mend is proposed.
3. **Change.** The picture read for the disc and the ratio is real and needed, since `screen()` has no patch means. But the near-black share is already readable through the door (`nearBlackShare`, 64 by 36). Re-reading it from a 320 by 180 screenshot gives a third resolution next to C5's 160 by 90. Also, the 10 to 1 figure comes from lamp illuminance, so the oracle must read linear luminance (sRGB decoded, before display tone), not display values. Otherwise the bar is wrong or unmeetable. Better text: keep the share from `screen().nearBlackShare` at black_level 24. Read the disc and the 9 by 9 lamp-foot to midpoint ratio from the keyframe screenshot, decoded to linear luminance. Take both at the `quay_street_from_quay` stand at 22:00 on both seeds, with Frank in the frame. Say in the oracle which luminance space 5.12.2 and 5.12.8 mean.
4. **Change.** The gaps are real: `perf()` has no draw calls, and 5.12.6 and 5.12.7 have no check. But the original says "logs". The hard caps must be 8.11.1's own, and a Quay Street stand is not necessarily the busiest view. Better text: "benchmark at the night view's stand with the wet mirror on, logging draw calls and triangles against 8.11.1's 1,000 and 1.5 million (the crowd version is C1b's)". Keep the resolution-log clause and the two shadow tests, and name the hook each one reads.

## B1 The Labs menu and the walking lab

1. **Change.** The missing name for `mix()` is real, but the mend puts a prose string into `footsteps.rules`, which a strict loader or schema may reject. Use a structured field, for example `"mix_id_pattern": "step.{surface}.{gait}"`, or check the schema first. Keep the Finish text as proposed.
2. **Change.** A record shape, key and box mark are needed. But the mend changes "kept in browser storage and the account database, as saves are" to "when the account database exists", which quietly softens the design. Keep the original sentence, and make the stage 1 test browser storage only. Check that a data-door mark is allowed under the frozen door, and that the reload keeps storage. Otherwise keep the record `{drill, build, date, feelRows, text}`, the key `ledger.notes.<drill>` and the test text.
3. **Change.** The page claim is real, but this is the advisor's design decision (PRECHECK says so for B9). The mend decides it quietly and edits B9, outside the six steps. Drop the B9 edit. For B1, say only that the menu, the notes box and the page are 6.11.1's part, built here, and leave the publish and B9 split to the advisor.

## B2 The cab

1. **Change.** The frame-pacing gap is real, and the door amendment is the right place. But the mend copies the accumulator into `door.js`, so the test would exercise a copy and not the game's own frame code. That weakens the test. Have the door call the game's own bank or frame function with dt = 1/fps. Compare the save text at the step counter reaching 600, not at a fixed frame count, because 1,440 frames at 144 may land on 599 or 600 steps. Log the amendment as the verifier's, with an audit line. The schema's `oneOf` is fine.

## B3 The driving yard

1. **Keep.** The Finish text is right and depends on B2's door. It needs the B2 changes above, so the replay uses the game's real frame path and a step-count stop.

## B4 The fight core

1. **Drop.** The problem is not real: CS-13 and verb:grab are B4's, and only the ring drill is B5's. The hardening restates what the block already has.

VERDICT: PARTLY — keep 3, change 7, drop 5

(Reviewed by claude-sonnet-5-5 through the Claude API.)

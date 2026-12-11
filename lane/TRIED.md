# TRIED: what was played, and how it went

Build 24b1aa03c480 (C5's final build, `node build.mjs --out dist`, 7,985 KB). Playwright through the harness, the
stepped clock, seeds 1990 and 20261207, viewport 1280 by 720 unless said. Each line is one thing tried; the faults
are F1 to F5 in FINDINGS-DRAFT.md. Notes with the exact door answers are in lane/notes-runA to runJ.json.

## A. The title and the ferry (seed 1990)

1. Launched seed 1990 and read the title; `control` said no movement, no cut scene, no pause. Fine.
2. Pressed nine keys at the title in one go (A, W, S, D, Space, Escape, Tab, E, Enter). Enter began New game; Escape after it left `control` with cut scene true and paused true, and the game was paused in the shot. Keys at the title do not corrupt it; a player mashing starts a game and pauses it. Fine (noted, not called a fault).
3. Let the ferry shot run with no input: control came to Frank at 1,020 steps in one run and 1,440 in another. Fine.
4. Pictures at 30, 120 and 600 steps of the shot: black; at 1,200 the autosave notice on black. Left alone at control, the picture was black at 4 real seconds and drawn at 6 without any key, then stayed drawn at 8, 10 and 14: the cloud renderer's slow first draw, measured and not called a fault (see F4's note).
5. Held S for 600 steps from the landing: Frank stopped on the landing's south edge (map y -28.0), no fall, no fault. Fine.
6. Turned right for 300 steps, then held W for 900: he stopped at the landing's west edge (x 4.0); no wall entered, faults empty. Fine.
7. Held W and D together for 120 steps (1.329 m), then W alone for 120 (1.271 m) from a later spot. No diagonal speed blow-up. Fine.
8. Idled 1,800 steps: no faults, Frank unchanged; the door's perf read logic p99 0.6 ms, worst 8.6 ms, frame p99 4,483 ms (one stall, the cloud's renderer). Fine on faults; the frame stall is the known cloud first-frame/large-shot cost.

## B. Pause, resize, hide (seed 1990)

9. Escape in play: paused; clock and Frank frozen over the next 600 steps. Fine.
10. Held W for 300 steps while paused: no movement, no clock. Fine.
11. Escape again: play resumed within 2 steps. Fine.
12. Resized 1280 by 720 to 640 by 360 and back: the drawing buffer went to 409 by 230, no page errors. Fine.
13. Put another page in front for 600 steps: the game clock advanced exactly 600 steps, no faults; back to play on return. Fine.
14. Escape twice at the title: nothing happens, no error. Fine.

## C. The walk and the talk (seed 1990)

15. Ran the frozen to-Sheila driver: 48 s, arrived at Sheila in Mickey's office, prompt "Talk to Sheila Dunn", control normal, faults empty. Fine.
16. Pressed E at Sheila: talk opened in 1 step; panel SHEILA DUNN with the greeting, "What do you make of the street these days?", "I'll leave you to it.", SAY, LEAVE and REPORT A LINE; Frank moved 0 m in the talk. Fine.
17. Mashed eight keys in the talk (W, Q, Space, Tab, ArrowDown, Enter, E, Backspace): Frank did not move; Tab switched the panel to own words ("Tab: suggested lines" after), no page error. Fine.
18. Saved inside the talk (`talkmid`, 81,731 bytes), pressed Escape (talk closed), then restored it: the talk is dropped, Frank stands at Sheila with control back. The A1 ruling (B-025) says a load drops a talk by design. Fine.
19. Pressed Enter after that restore: no panel, no error, control stays with Frank. Fine.
20. Restored the same save twice back to back: the same place and control both times. Fine.
21. Saved at Sheila, held S for 700 steps to walk away, then restored: the restore was exact (x 126.063, y 9.480), but the walk itself moved 0.03 m because he was against the office wall, so "another place" was not achieved. Restore fine; the walk-away part of the try was void.
22. Pressed E six times at the office door in quick succession: the first press took him in; the rest opened or kept the talk, since Sheila was in range and A5's rule keeps the door prompt off while a person is in talking distance. No stuck state, no fault.
23. Idled 20,000 steps with the talk open: Frank unchanged, faults empty, logic step worst 0.4 ms. Fine.

## D. Title screens, Settings and saves (seed 1990)

24. Walked the title with Down nine times: focus moves through the items and wraps. Fine.
25. Opened Settings from the title and left with Escape: returned to the title; no error. Fine.
26. Settings: 40 Downs walked the page's own scroll box (scroll 0 to 429 as the focus reached the lower controls); every setting is reachable by keys. Fine. (An earlier suspicion that the box did not scroll was wrong: the reading had watched the document, not the box.)
27. Opened Subtitles from the title and left with Escape: fine.
28. Used the pad at the title (PadDown twice, PadA, PadB): accepted, no error. Fine.
29. Held ArrowDown and PadDown together for 10 steps at the title: no crash; the state afterwards said a game was under way. Cause not traced; no fault seen.
30. Opened the Save game screen from pause: eight slots, all EMPTY, with BACK and the permanence line. Fine.
31. Opened the Load game screen: eight manual slots; fine.
32. Opened Settings and pressed PageDown: the box jumped to scroll 1,329 while the focused control went above the viewport (top -504); Home and End did nothing. F5.
33. Mouse wheel over Settings: the box scrolled to the SOUND and LIVE TALK sections (lane/frames/06-f-settings-wheel.jpg). Fine.
34. "Save and quit to the title", then Continue, five cycles: the save loads every time; the picture is black but for the autosave notice at the 2 real second sample and `control` reads paused for the first 30 steps, then play. Measured as the same slow first draw; not a fault (F4's note, runN).
35. Saved by the door (quitprobe, 81,556 bytes) and restored through the door: exact. Fine.

## E. Window size and layout (seed 1990)

36. At 1280 by 720 the title's foot blurb is cut mid-sentence by the bottom edge. F1.
37. In the talk at 1280 by 720, the button "Say something in your own words" shows "Say something in your ow" (clipped at the button edge). F2.
38. At 640 by 360 the title menu overflows: NEW GAME's box runs from -44 to 7 (half above the window), QUIT from 370 to 421 and READ THE MENUS ALOUD from 429 to 480 (below the 360 window); no scroll box; a mouse click at New Game's centre (y -18.7) does nothing; Down reaches the invisible Quit. F3. (640 by 360 is below the game's own offered sizes, the smallest being 1280 by 720.)
39. Back to 1,280 by 720: the layout returns, no error. Fine.

## F. The second seed (20261207)

40. Ran the whole of E's pause, save-and-quit and load sequence on seed 20261207: the same pause behaviour (clock frozen), the same save and Continue cycles, no faults. Fine.

## G. First frame and Continue, the follow-up

41. New game to control, 60 ticks, then no input at all, pictures at 4, 6, 8, 10 and 14 real seconds: black at 4 and drawn at 6, then drawn to 14. The first draw is slow in the cloud; measured, not a fault (F4's note).
42. Five Continue cycles in a row (Save and quit, then Continue): each loaded the save; each read black at the 2 s sample and paused for 30 steps, and the runN measurement shows the world draws by 6 s with no input. Fine.

## H. The talk panel and a save from another place

43. Walked to Mickey's door, saved (`outside`), entered, walked to Sheila, opened the talk and shrank the window to 640 by 360: the panel's top (SHEILA DUNN and the first two lines) is above the window with no scroll. F3's second symptom, at a size below the game's offered ones.
44. Restored the `outside` save from inside the talk: Frank was back on the street at Mickey's door (x 123.04, y 9.47), the talk gone, control normal; the street and the "Go into Mickey's" prompt were drawn. Fine.
45. Pushed Frank into the walls around Mickey's door from four standing places in eight directions each (32 pushes of 250 steps), testing his place against every building plot in data/map.json at a 0.2 m inset: no push put him inside a building, and the mon said street each time. Fine.

## I. What was not reached

- Every wall and corner of Quay Street beyond the landing's edges, the office wall and the 32 pushes around Mickey's door: the corners of the rest of the street and the yard were not swept one by one.
- A save made in the street restored from inside Mickey's office: the office wall blocked the 700-step walk away, so this was not achieved.
- The other written first-hour scenes (Kevin's, the walk-round): not staged on the map yet (PROGRESS).

# Gun feel readings from footage (n07-3), started 7 December 2026

Each reading: clip, frame rate (from the player's own format list, getPlayerResponse adaptiveFormats), the frames counted, the method. One game alone is a lead; a figure needs two games or a named lead (QUESTIONS.md). Evidence pictures in F:/LedgerTools/game-inputs/footage/<video id>/ (outside git).

## Method (17:40)

The pane plays no video while hidden, so playback-based frame rates and audio cannot be used. Instead a page script (gunScan, written this session from frame_sheet.js's scanRed) seeks frame by frame (1/29.97 s) over a box round the gun and logs the mean brightness change between frames; a one-frame spike, more than twice both neighbours and at least 10 levels, marks a candidate shot. Candidates are checked by eye on a 12-frame sheet. The colour test for a muzzle flash failed on a sunlit pier (sky and planks pass it); the change spike works because the recoil throws the muzzle up in one frame.

## GTA V, heavy revolver, single player

Clip: https://www.youtube.com/watch?v=ano3pm-zUZI "Grand Theft Auto 5 Single Player Heavy revolver" (Eric Phan, 43 s, 1280x720 at 29.97 fps; third person, daylight, the pier; uncut from about 5 s to 38 s). Read 7 Dec 2026.

- Candidate shots (change spikes), 5 to 38 s: 5.167, 6.068, 7.069, 7.669, 10.305, 10.772, 12.074, 12.708, 13.342, 14.009, 17.446, 18.213, 18.814, 20.349, 25.420, 27.656, 32.761, 33.095, 33.328, 33.629, 34.096, 34.563, 34.696, 37.032, 37.599 s. Not all checked.
- Checked by eye (sheet 33.062 to 34.596, evidence 33.062-34.596-recoil-sheet.jpg): the muzzle is thrown up on the spike frame and the next (33.095 and 33.128; 34.096 and 34.129; 34.563 and 34.596) and is back down by the third frame (33.596 shows it down before the 33.629 shot).
- **Rate of fire (G5), lead:** the fastest checked run 33.095, 34.096 and 34.563 with 33.629 between: shots about 0.47 to 0.53 s apart, about 2 shots a second. The player's own pace may limit it: a lead until a second clip or game shows the same cap.
- **Recoil and return (G4), lead:** muzzle up for 2 frames (about 0.07 s), back at aim by the third (under 0.1 s). The climb's angle is not read (third-person camera, no reticle in view).

## Still to read

Draw (G1) and aim settle (G2) need a clip that shows the button or the moment the gun leaves the holster; reload (G6), the empty click (G7), hit reactions (G8). Second games: RDR2 (the Cattleman showcase -bPqec0Wkzw is 30 fps, first person and night in its shooting part: poor), Sleeping Dogs, GTA IV. Fists: FISTS-SOURCES-2026-12-07.md's clips, Sleeping Dogs' 60 fps one first.

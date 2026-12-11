status: done
What I did: played the built opening (build 24b1aa03c480) off-script on the stepped clock with two seeds, 1990
and 20261207, through Playwright drivers I wrote in lane/drivers/ (lib.mjs, runA to runJ). 40 things tried and
listed in lane/TRIED.md: the title and keys mashed through the ferry, landing edges and walls walked into, two
keys at once, idle for 1,800 and 20,000 steps, pause and Escape at every screen, resize to 640 by 360, a second
page in front, pad and keys mixed, a save inside the talk and its load, the same save twice, quick presses at
Mickey's door, the walk to Sheila, keys mashed in the talk, Save and quit then Continue twice, the Save and Load
screens, and the Settings page by keys and wheel. No game code was changed.
Faults written up in lane/FINDINGS-DRAFT.md: F1 the title's foot blurb is cut mid-sentence at the default 1280 by
720 (minor); F2 the talk's "Say something in your own words" button clips to "Say something in your ow" (ugly);
F3 at 640 by 360 the title menu runs off both edges and the mouse cannot click New Game (minor, below the offered
window sizes); F4 a watch note, not called a fault: after Continue one cycle read paused for 10 to 30 steps with a
black picture but for the autosave notice, the next cycle came up playing, so the cloud renderer's blank first
frame is not ruled out; F5 PageDown in Settings scrolls the box while the focus stays on an off-screen control
(minor). Everything else was fine: pause freezes the clock and Frank; a load drops a talk as A1's ruling says;
saves restore exactly, twice over; the office and landing walls hold; no fault was raised by the game's monitors
or the door in any run.
What is next: if the job goes on, settle F4 by running Continue five times and watching the first second on the
PC; sweep Quay Street's corners one by one, which this slice did not; and retry a save made in the street and
restored from inside Mickey's office (the 700-step walk away was blocked by the office wall). F1 and F2 are cheap
layout fixes; F3 would be a minimum window size or a narrower title layout.
Files that matter: lane/TRIED.md (40 tries with results); lane/FINDINGS-DRAFT.md (F1 to F5); lane/drivers/lib.mjs
and runA to runJ.mjs (the play and the exact door calls); lane/notes-runA to runJ.json (the recorded answers);
lane/frames/*.jpg (the pictures cited).
Checks I ran and their results: `node build.mjs --out dist` built build 24b1aa03c480 from the ready-made start
(exit 0). Every run launched through harness/door-record.mjs with the harness reads and monitor collector; every
run's `LEDGER.game.faults` was empty and no page error appeared, only the renderer's GL warning about ReadPixels
stalls. The frozen to-Sheila and walk drivers ran clean (48 s to Sheila; the walk reached Mickey's door). The
game clock, Frank's position and the monitor snapshot were read for every probe; no run was left with play
blocked. All writing is under lane/; nothing over 1 MB; pictures are 1280 by 720 JPEGs under 100 KB each.

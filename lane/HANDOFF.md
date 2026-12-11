status: done
What I did: played the built opening (build 24b1aa03c480) off-script on the stepped clock with two seeds, 1990
and 20261207, through Playwright drivers I wrote in lane/drivers/ (lib.mjs, runA to runO). 45 things tried and
listed in lane/TRIED.md: the title and keys mashed through the ferry, landing edges and walls walked into, two
keys at once, idle for 1,800 and 20,000 steps, pause and Escape at every screen, resize to 640 by 360, a second
page in front, pad and keys mixed, a save inside the talk and its load, the same save twice, quick presses at
Mickey's door, the walk to Sheila, keys mashed in the talk, Save and quit then Continue five times, the Save and Load
screens, and the Settings page by keys and wheel. No game code was changed.
Faults written up in lane/FINDINGS-DRAFT.md: F1 the title's foot blurb is cut mid-sentence at the default 1280 by
720 (minor); F2 the talk's "Say something in your own words" button clips to "Say something in your ow" (ugly);
F3 at 640 by 360 the title menu runs off both edges, the mouse cannot click New Game, and the talk panel's top is
off-screen (minor, below the offered window sizes); F5 PageDown in Settings scrolls the box while the focus stays
on an off-screen control (minor). F4 (the black first frames after New game and Continue) was measured and set
aside as not a fault: the world draws by 6 real seconds with no input at all, so it is the cloud renderer's slow
first draw, not a screen waiting for a key. Everything else was fine: pause freezes the clock and Frank; a load
drops a talk as A1's ruling says; saves restore exactly, twice over, and a save made in the street restored from
inside Mickey's office put Frank back at the door; the office and landing walls hold; no fault was raised by the
game's monitors or the door in any run.
What is next: F2 is the clearest fix (the own-words label should fit or wrap); F1 is a layout fix to the title's
foot; F3 would be a minimum window size or a narrower title and talk layout; F5 is a focus-and-scroll fix. If the
job goes on, sweep the rest of Quay Street's corners one by one, which this slice did not, and check the first draw on the PC,
where the renderer is fast.
Files that matter: lane/TRIED.md (45 tries with results); lane/FINDINGS-DRAFT.md (F1 to F5, with F4 measured and
set aside); lane/drivers/lib.mjs and runA to runO.mjs (the play and the exact door calls); lane/notes-runA to
runO.json (the recorded answers); lane/frames/*.jpg (the pictures cited).
Checks I ran and their results: `node build.mjs --out dist` built build 24b1aa03c480 from the ready-made start
(exit 0). Every run launched through harness/door-record.mjs with the harness reads and monitor collector; every
run's `LEDGER.game.faults` was empty and no page error appeared, only the renderer's GL warning about ReadPixels
stalls. The frozen to-Sheila and walk drivers ran clean (48 s to Sheila; the walk reached Mickey's door). The
game clock, Frank's position and the monitor snapshot were read for every probe; no run was left with play
blocked. All writing is under lane/; nothing over 1 MB; pictures are 1280 by 720 JPEGs under 100 KB each.

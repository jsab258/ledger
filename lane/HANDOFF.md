status: continue

Job J05, slice 2 (Flash lane). Fixed the Claude reviewer's first fault: street-to-shop-20261207-03 showed the street outside with the "Leave Mickey's office" prompt over the taxi bay, while the 1990 seed showed the office. The transition had fired (the prompt was the office's), but the canvas still held the last frame drawn before the camera moved, and the frame was taken before the next resting draw. So the two seeds were out of step in the picture, not in the door. On the stepped clock the door now draws the picture itself when the steps change Frank's space, so a read or a screenshot straight after the tick is that step's picture (src/main.js, present()). No oracle changed.

What is next
- The critique in lane/CRITIQUE.md is truncated after the heading of fault 2, so only fault 1 could be acted on. Read the next critique on these frames when it comes.
- Grime and the material macro rows (5.12.5) are still not built: the largest remaining picture gap from the J04 recipe (its rank 3). The office's bright, flat read (the J04 study's 2.2) is the next.
- The five world faces still owe their dated photographs (owed art, listed by O5).

Files that matter
- src/main.js: present() draws the stepped picture once when the steps change Frank's space, so the canvas and the words cannot disagree; the frame loop still draws real play.
- lane/frames/: the sixteen frames, converted again from the final artifacts, 1600 by 900, 146 to 217 KB each.
- build/PROGRESS.md: the slice's line.
- Build note: this worktree's sparse set did not include production/fonts, so the build warned "face file missing" and O5 would fail. Run `git sparse-checkout add production/fonts` once before building.

Checks run and their results
- Build: node build.mjs --out /tmp/dist4, build 94f9cdcbcde8.
- Full suite on /tmp/dist4, both seeds (node test/oracles/C5/run.mjs):
  - O1 adaptation never brightens the day street: PASS both seeds (19 pairs each; worst lift -0.00001 and 0.00017 against the 0.008 tolerance).
  - O2 pin and grade from data: PASS both seeds (pin 4.0 at both reads each; the six grade fields exact; AgX 0.25; renderer tone mapping none).
  - O3 street to shop settles: PASS both seeds (flip at once; residual 4.78% of the step at 4.5 s against 6%; office picture means 0.35171 and 0.35365 at 1990, 0.35358 and 0.35319 at 20261207, differences 0.00194 and 0.00039 against 0.01).
  - O4 no black frame: PASS both seeds (153 pictures each; worst near-black 0.1072 and 0.1063 against 0.9).
  - O5 period lettering: PASS both seeds (five faces used, all loaded, five font files from the game's folder; five photographs owed as owed art).
  - O6 grey-day rubric: the machine screens pass both seeds (near-black 0 to 0.0315, luma spread 34.14 to 51.54); the judged half is owed to the verifier (C5_VERDICTS).
  - O7 nothing unruled: PASS (186 files).
  - O8 cues colour-blind: the machine half passes (40 frames, 20 a seed, with cues; every simulated picture neither flat nor near black); the judged half is owed to the verifier (C5_AX11_VERDICTS).
- Standalone O8 on the same build before the suite: same result, and 20261207-03 was the office in both runs.
- The sixteen lane frames are convertible again from build/artifacts/keyframes/C5/C5-<seed>/01-start.png to 06-end.png (O6) and build/artifacts/ax11/C5/<seed>-02-normal.png and <seed>-03-normal.png (O8) with Pillow, at 1600 px wide.

# B3b check: the verifier's results

Run pc3-verify-B3b, on his third account, 20 Dec 2026. The verify role of build/briefs/verify.md ("Check a step"),
BUILD-METHOD 4.5's checks in order, B3b's block in STAGE-1-PROMPT heading 5 with headings 3 and 4. pc3/b3b stands for
stage-1-wip/B3b; the red commit is 29edc4ed9 ("B3b tests red"); the oracles are test/oracles/B3b, run twice on both
seeds, 1990 and 20261207. Every tool from the trusted copy (git archive of origin/stage-1-build at e99f2f1f0, unpacked
in /home/claude/trusted). Every command that ran or built the step's code began with
env -u LEDGER_CLAUDE_KEY -u ANTHROPIC_API_KEY -u ANTHROPIC_AUTH_TOKEN -u CLAUDE_CODE_OAUTH_TOKEN.

Set-up: the log driver set (git config merge.appendlog.driver, the trusted appendlog_merge.py). pc3/b3b checked at
39591cbc8, the builder's hand-off commit. Brought up to date with origin/stage-1-build: nothing to merge (its head
e99f2f1f0 is already the branch's merge-base). The ready-made start: ready_start.py assemble with ledger-reading's
ready-start/art, exit 0 ("ready-made start matches its manifest").

## Check 1: the guards. Pass

Commands:
- python3 /home/claude/trusted/harness/readonly_guard.py --base e99f2f1f0 --head HEAD (the merge-base with
  stage-1-build): exit 1, 15 guarded changes, each accounted for below.
- bash /home/claude/trusted/tools/lane/build/commit_guard.sh e99f2f1f0 HEAD: clean (no file over 500 KB; the only
  images are in build/diag/).
- build/DECISIONS.md and build/PROGRESS.md: no line removed or changed (the builder added none).
- git merge-base --is-ancestor 29edc4ed9 origin/pc3/b3b: the red commit is in the pushed history; no merge, no
  rewrite (five commits on one line from the red commit).

The 15 guarded changes:
- test/oracles/B3b/ checks/drive.txt, checks/walk.txt, fakepad.js, lib.mjs: the red commit's own files, unchanged
  since. The opener's, not the builder's.
- test/oracles/B3b/README.md, own.mjs, run.mjs and test/drivers/lab-walking/recentre.mjs (frozen at B1): changed
  after the red commit. Ruled below, each as the opener would have before the step opened.
- build/HANDOFF-PC3-B3B.md: the hand-off this account's arrangement asks for (it ends "B3b built, ready for its
  check"); not a guarded file the game reads. Accepted as the arrangement's.
- build/diag/b3b-*.jpg (six, each under 151 KB): diagnostics, allowed there by the commit guard; deleted at green.

## The tests changed after the red commit

1. test/oracles/B3b/run.mjs, O1 sets aside one kind of tester report. Taken as my own amendment.
   The source line: B3b's Finish, "The device last used names the controls: any pad input redraws every control
   name on screen ... and any key or mouse input turns them back", and O1's own source ("by keys the same screens
   draw no pad name"). The frozen tester's cab check (B3f/pt/lib/checklist.mjs, drive-out-and-in) gets Frank out and
   back in by the pad, then at once reads the Get out prompt "on the keyboard" before its first key press. A build
   that keeps B3b's rule must then name the pad's Triangle, and since the yard's Get out key is F (data/verbs.json
   key.car_out), the tester tries E first and reports prompt-wrong-buttons. Unamended, O1 fails every build that
   keeps the block's rule: the opener would not have written it so.
   The rule as written sets a report aside only when the lab's whole run has exactly one prompt-wrong-buttons
   sighting (the tester merges every text of that kind into one report with the summed count), its words are the
   get-out reading's, and in its replay the last press before the closing run of keyboard presses was the pad's.
   Where it could still be loose: if keyboard presses (a brake) came between the pad and the reading, the rule would
   still set the report aside. That needs a build which both ignores the device at the flat-ground reading and gets
   a later one wrong, which O8 and O9 fail on their own; and I close it in practice by reading every set-aside
   report's replay myself in check 2 and counting it unless the keyboard presses after the last pad press are only
   the get-out tries the report lists. Kept as strict as the block asks.
2. test/oracles/B3b/own.mjs, O5's route can keep a picture of each screen. Taken as my own amendment.
   Only when B3B_SHOTS is set (and B3B_SIZE picks the window); otherwise route() opens the game exactly as before
   (open() with an empty options object is its default). A picture taken never feeds a verdict. It is what lets
   the verifier judge B3b's "judged: the glyphs read at 1280 by 720 and 1920 by 1080". No test is eased.
3. test/oracles/B3b/README.md: the "Changed after the red commit" section describing 1 and 2. Taken.
4. test/drivers/lab-walking/recentre.mjs (frozen at B1), the cue match from "press h" to /\bpress (?:h|r3|rs)\b/.
   Taken as my own amendment, against build/frozen-drivers.json.
   B3b makes the re-centre cue name the device in hand, so under route P (the harness carries the driver's keys by
   the pad, the driver untold) the cue reads "press R3" and the old match would stall the drill. The driver still
   only presses KeyH, still steers by the cue alone (no position, no tick count), and still calls only the door;
   B1's oracles judge the drill as before. The word boundaries are tighter than the old includes(). Frozen again at
   green.

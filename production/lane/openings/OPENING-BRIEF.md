# Opening a B step ahead of the build (the job runner)

Why: Jafar wants the B steps (the feel labs: walking, the cab, driving, fighting, sight and sound, guns) to go much faster (his pick A, 15 Dec 20:36). The build does one step at a time: a verifier writes a step's tests (its oracles), a builder builds it, a verifier checks it. From tonight the tests of several B steps are written at the same time in separate sessions like this one, the Flash lane builds them on side branches, and the build only checks and takes them in, in order. You open ONE step, STEP (named in the job text). Your work is the same as the build's verifier opening a step; only where it lands differs.

## Where

- Repository jsab258/ledger. You never push stage-1-build, stage-1-lease, stage-1-wip/*, main or wip (your standing rules: lane-2026-11 only). Everything you make goes to production/lane/openings/STEP/ on lane-2026-11; the advisor lands it on stage-1-build under the build's lease.
- The build as it stands: origin/stage-1-build. B1 (the Labs menu and the walking lab, 6.11.1 and 6.11.2) is being built now on origin/stage-1-wip/B1 and is not green yet. Every B lab after it lives in that Labs menu, so read stage-1-wip/B1 (src/labs.js, data/labs.json, test/drivers/lab-walking/, test/oracles/B1/) to see how a lab is reached, reset and driven, and write your oracles so they work once B1 is in.

## Read first

1. build/briefs/verify.md on origin/stage-1-build: "Open a step" is your job, word for word, with "commit to stage-1-build" read as "write to production/lane/openings/STEP/".
2. production/lane/build-plan/STAGE-1-PROMPT.md: heading 0, headings 3 and 4, and STEP's block in heading 5 (Builds, Reads, Proves, Finish, Routes). The parts it builds through `python3 tools/lane/build/part.py` as the brief says; production/lane/build-plan/FINISH-1.md; BUILD-METHOD.md 4.4 and 4.5.
3. test/oracles/B1/ and test/oracles/A4/, A5/, A6/ for how this build's oracles are written, run and calibrated; harness/README.md.
4. production/lane/build-plan/EARLIER-WORK.json: every entry whose "serves" names STEP (reuse first: what earlier work the builder must start from, and whose floor the game must not fall below).

## Do

1. The ready-made start, exactly as verify.md says (the Artifact read of the 13 art files, then ready_start.py assemble). Without it, write "no ready-made start" in the end row and stop.
2. Check STEP's mark as verify.md says.
3. Write its oracles in test/oracles/STEP/ (README naming each oracle's source line, run.mjs, any lib), every expected value from its source text, and a section "What the builder owes these oracles" (drivers, names, records) as B1's README has.
4. Calibrate as verify.md says, on a scratch copy: stage-1-build's head with stage-1-wip/B1 merged in locally (never pushed), both seeds, with the ready-made start. See each oracle fail for the missing capability itself, not for noise, a reading the finish no longer sends, or a probe the copy cannot hear; mend any that does; write the measured values beside each threshold in the README. If a full run is too long for this session, say which runs are owed.
5. Write production/lane/openings/STEP/ on lane-2026-11 holding: test/oracles/STEP/ exactly as it should land; OPENING.md with the mark check, the calibration table (oracle, seed, value, threshold, red for what), what is owed, and the one audit line for build/DECISIONS.md. Commit and push as your standing rules say (git pull --rebase origin lane-2026-11, then git -c push.negotiate=true push origin lane-2026-11).
6. Your standing rule's fresh reviewer checks the oracles against STEP's Finish line and sources before you push the final version; fix once.

Rows: start and end on https://claude.ai/artifact/1VZHkCBAHdw8HBdNHrByL8, collection reports, doc_id suffix "opening-STEP"; the end row "Build row. STEP opened ahead: N oracles, red on the head for <what>, owed <runs>. Model: <exact model>." Opus 5.5 at high effort; no Fable; no web fetches. Plain words, British spelling, no em dashes, no italics. End with one line saying what you did.

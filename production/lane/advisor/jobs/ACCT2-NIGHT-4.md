# ACCT2-NIGHT-4: the second account's last allowance on his work Mac, 8 to 9 Dec 2026

His words, 19:20: the account is at 89%, resets tomorrow morning, no other work expected. Same machine, same rules: keep every rule in ACCT2-NIGHT-1.md's "Rules" section and ACCT2-NIGHT-3.md's opening paragraph (pc2/ branches only, never the build's or lane's branches, never ask him anything, push at least every hour, no helpers, plain words, British spelling, third person, no em dashes, no italics, the game's facts). Reuse ~/ledger-acct2 and fetch afresh. The Mac cannot run the game itself (its ready-made start needs art the Mac cannot reach), so none of these jobs needs it. Add a paragraph a job to the return file on pc2/return, headed "Fourth run".

## Job I (first): EFFICIENCY-1's changes 2 and 3, ready to land (branch pc2/tools-eff, from origin/stage-1-build)

production/lane/build-plan/EFFICIENCY-1.md (branch pc2/efficiency), section 3, changes 2 and 3, and section 4. The advisor already landed change 1 (build/briefs/verify.md, "calibrate each before committing").
1. Change 2, a preflight for every slice: a small script under tools/lane/build/ and the wording in build/briefs/build.md, so that before the builder starts the session checks that the ready-made start assembled, the merge of stage-1-build is clean, the step's oracles run (red) on the builder's copy, and no harness_due piece before the step is open; on any failure it exits as the start rule does, counting no attempt. Selftests for each check, failing on a planted bad case.
2. Change 3, resume rather than restart: a short working note in build/HANDOFF.json (what is built, what is next, which files matter, which tests ran), its schema and handoff_check updated, and build.md's slice brief giving the note first and loading the rest by path. Selftests.
3. Section 4's smallest logging: whatever lets each slice's builder tokens be split into fresh input, cache reads, cache writes and output, from data the builder's run already returns.
4. build/notes/TOOLS-EFF-NOTE.md: each change, its test, what the advisor must check before landing it under the lease, and anything that only runs on the build's Linux machine (macOS lacks GNU tools; say which).

## Job J: how big stages 2 and 3 are, for his gate 2 decision (branch pc2/gate2-sizing, from lane-2026-11)

At gate 2 (after step C16) he decides the prototype's size: stages 2 and 3 built in the browser in full, or only what is new there (deepened systems, key story scenes judged in play) with the rest going straight into Unreal (production/lane/advisor/RUNWAY.md, gate 2 row; RULINGS 25 Nov on the three stages). Write production/lane/build-plan/GATE2-SIZING-1.md:
1. Stages 2 and 3 against stage 1 in the plan's own units, from the blueprint (production/lane/blueprint/) and the build plan: systems, scenes, steps, shares, first-of-its-kind against volume work, what stage 1 already builds that they reuse.
2. Each option's cost in weeks at EFFICIENCY-1's measured cost per green share, at both its ends, and what each option would leave untested before Unreal.
3. What cannot be sized yet and what stage 1's next weeks will tell.
Facts and figures only, every number from a record or marked an estimate; no recommendation (the advisor brings it to him).

## Job K, with allowance left: the radio fold, ready for pc-inbox (branch pc2/radio-fold, from origin/pc-inbox)

Fold pc2/radio-writing's build/pc/RADIO-DRAFT.json into build/pc/BRIEF.json as BUILD-METHOD 4.13 says, under the advisor's decisions (DECISIONS.md 8 Dec 16:45): the station voices' items marked owed his casting (silent until his yes), music items in Ogg Vorbis, and the national headline naming an MP called Frank reworded to "Birkenhead's MP" (the game's lead is Frank). List in build/pc/RADIO-FOLD-NOTE.md the data line on stage-1-build that still says the radio carries no real news, for the advisor to change under the lease. Run both gates.

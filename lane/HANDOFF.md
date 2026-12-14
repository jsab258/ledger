status: done

What I did: fix round 2 from CRITIQUE.md. MUST 1: the C22 Sweep line in STAGE-1-PROMPT.md now ends "it is proved at C34. R20's typed path is proved here, in the Finish above.", with the trailing clause cut. NOTE 3: the C23 Finish cites the RT2-19 row and the INV-25 row in COVERAGE-1.csv by id instead of line numbers. MUST 2: REPORT.md wording corrected and this hand-off state it plainly. Everything from slices 1 and 2 stands.

What is next: advisor can take branch lane-J30 into the build. Two items remain for the advisor only because the brief bars touching them: append the sweep sentence to C34's Finish (line 623); copy production/lane/blueprint/data/jobs/envelope_landing.json and data/ledger-texts.json to the root data/ before C16 opens.

Files that matter: production/lane/build-plan/STAGE-1-PROMPT.md, COVERAGE-1.csv, NEW-STORIES.md; production/lane/blueprint/BLUEPRINT-03-story.md; production/lane/blueprint/data/jobs/envelope_landing.json, data/ledger-texts.json, data/tools/wave2/jobs_src.py; lane/REPORT.md.

Checks: cover_check.py 0 failures (649 lines, 61 steps, shares 100.0); cover_check --selftest 11/11; order_check.py 0 failures; order_check --selftest 3/3. Each replaced old string found exactly once.

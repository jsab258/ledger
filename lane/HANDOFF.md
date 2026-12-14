status: done

What I did: wrote every mend FIXES.md proposes for C15 to C24, with the advisor's answers to its seven questions, into STAGE-1-PROMPT.md, COVERAGE-1.csv, NEW-STORIES.md, BLUEPRINT-03-story.md and the blueprint data copies (envelope_landing.json, its generator jobs_src.py line, ledger-texts.json). Fix round 1 from CRITIQUE.md is done: MUST 1 (branch 6 is proved at C32 in C15 Proves and the N05 note; S09 row notes added), MUST 2 (C22 Sweep line says the full sweep is not proved here, it is proved at C34), and NOTEs 4 to 7 (3.4.2 oracle folder and check id at C22, "; N02 by pad" cut from 50 verb rows, C23 live advisor condition removed, N05 note says C15 re-runs branches 1 and 2 whole). NOTE 9 confirmed: checkers pass.

What is next: advisor can take branch lane-J30 into the build. Two items remain for the advisor only because the brief bars touching them: append the sweep sentence to C34's Finish (line 623, CRITIQUE NOTE 3); copy the blueprint data/jobs/envelope_landing.json and ledger-texts.json to the root data/ before C16 opens (CRITIQUE NOTE 8). Also CRITIQUE NOTE 4's 3.4.2 oracle folder and check id now read C22.

Files that matter: production/lane/build-plan/STAGE-1-PROMPT.md, COVERAGE-1.csv, NEW-STORIES.md; production/lane/blueprint/BLUEPRINT-03-story.md; production/lane/blueprint/data/jobs/envelope_landing.json, data/ledger-texts.json, data/tools/wave2/jobs_src.py; lane/REPORT.md.

Checks: cover_check.py 0 failures (649 lines, 61 steps, shares 100.0); cover_check --selftest 11/11; order_check.py 0 failures; order_check --selftest 3/3; JSON and Python parse; CSV 649 rows x 15 columns. No share or hours moved, so BUILD-METHOD.md and build/STATE.json unchanged.

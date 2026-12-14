status: done

What I did: wrote every mend FIXES.md proposes for C15 to C24, with the advisor's answers to its seven questions, into STAGE-1-PROMPT.md, COVERAGE-1.csv, NEW-STORIES.md, BLUEPRINT-03-story.md and the blueprint data copies (envelope_landing.json, its generator jobs_src.py line, ledger-texts.json). The last check's MUST is met: C22's Finish covers N02 whole with step 5 included because item 3's recommended answer moves 3.4.2 to C22.

What is next: advisor can take branch lane-J30 into the build. One item left to the advisor's scope rule: C22 item 2's answer (full core-verb pad sweep at C34) is recorded in C22's block and coverage notes, but C34's Finish was not touched because the brief forbids steps outside C15 to C24.

Files that matter: production/lane/build-plan/STAGE-1-PROMPT.md, COVERAGE-1.csv, NEW-STORIES.md; production/lane/blueprint/BLUEPRINT-03-story.md; production/lane/blueprint/data/jobs/envelope_landing.json, data/ledger-texts.json, data/tools/wave2/jobs_src.py; lane/REPORT.md.

Checks: cover_check.py 0 failures (649 lines, 61 steps, shares 100.0); cover_check --selftest 11/11; order_check.py 0 failures; order_check --selftest 3/3; JSON and Python parse; CSV 649 rows x 15 columns. No share or hours moved, so BUILD-METHOD.md and build/STATE.json unchanged.

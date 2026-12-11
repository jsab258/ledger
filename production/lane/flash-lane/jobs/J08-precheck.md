# J08: pre-check of the steps still to build

Why: each step of the stage 1 build is opened by a verifier who writes its tests, then built in slices. When a step's plan has a gap, a contradiction or a missing input, a session finds out the expensive way: C6's tests were disputed twice, each time costing a session. You read the plans ahead of the build and list such problems, so they are fixed before a session reaches them.

Your steps are named in your job title. For each one:
1. Read its block in production/lane/build-plan/STAGE-1-PROMPT.md heading 5 (Builds, Reads, Proves, Finish, Routes), its rows in production/lane/build-plan/COVERAGE-1.csv, the blueprint parts it names (production/lane/blueprint/BLUEPRINT-*.md; tools/lane/build/part.py prints a part if you need it, or search the files), and the data files it reads (data/, with data/schemas.json).
2. Check it against what exists: build/CODEBASE-MAP.md and src/ for what the game already has; earlier steps' blocks for what they will have made by then; harness/ for what tests can drive (drivers, routes, keyframes).
3. List every problem, each one line in lane/PRECHECK.csv with these columns: step, kind (gap, contradiction, missing data, missing art, missing harness, unclear test, depends on a later step, too big for its size, canon risk), what exactly (quote the line), where (file and part), why it will cost a session, a proposed fix in one sentence, and how sure you are (sure, likely, check).

Then lane/PRECHECK.md: per step, two or three lines on its readiness (ready, small fixes, needs a design decision), and at the top the ten problems most likely to cost a session.

Do not change any plan or data file: this is a list for the advisor. Do not decide story or canon questions: name them as needing a decision.

Done: every step in your title checked, both files written.

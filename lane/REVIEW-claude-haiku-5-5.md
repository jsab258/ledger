1. **MUST, COVERAGE-1.csv, D32 row (old line 325).** The worker deleted the D32 row outright. The advisor's answer only said to drop D32 from C30 Builds, and FIXES.md says the row should move to a later stage or none. Deleting it removes the coverage record of his decision 32 with nothing in the record saying why. Restore the row and set its home to what the advisor decides, or to a value cover_check accepts, and say which in the report.

2. **MUST, production/lane/blueprint/data/tune.json, sound.reach.banger row.** The advisor's answer (FIXES.md C29, and sounds.json's `reach_key_owed`: "add there") targets the build's tune.json. The worker wrote the row only into the blueprint copy and says data/tune.json was outside its paths. As it stands the build's tune.json has no sound.reach.banger, so the C29 oracle cannot find its reach. Before the branch is taken, the same row must be added to data/tune.json (or the advisor must confirm which file the build reads). The worker cannot make this change within its scope, so the takeover step needs it.

3. **NOTE, production/lane/blueprint/BLUEPRINT-07-shape.md, CLK-01.** The advisor asked for the waking hour to be stated in the story data and quoted from there. The worker quoted "Monday, ten past nine in the morning" from SPINE-CARDS.md S01 instead, and that card is not in the diff, so the quote cannot be checked here. Confirm the card says this word for word, and ideally put the hour in the story data as the answer asked.

4. **NOTE, STAGE-1-PROMPT.md, C27 and C34 Reads lines.** The new Reads line names data/role-kits.json, which does not exist in data/. The advisor chose this text, so it is not a worker fault, but a builder reading it cannot read the file. Add "(not yet in data/)" or leave a marker so the gap is visible at build time.

5. **NOTE, lane/REPORT.md, checks section.** The cover_check and order_check results and the "normalised string compare" claim cannot be confirmed from the diff. Paste the command output into the report so the advisor can see the pass without rerunning.

VERDICT: PARTLY (MUST findings 1 and 2 need a fix round or a takeover step before the build can take the work in). The mends and answers are otherwise written as FIXES.md gives them, with no scope creep, so once the D32 row is restored and the banger row reaches the build's tune.json, the branch can go in.

(Reviewed by claude-haiku-5-5 through the Claude API.)

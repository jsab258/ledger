# Brief for the menders of the measure's follow-up (design queue item 10b, 1 Dec 2026)

You do one bounded part of item 10b for the LEDGER blueprint (a 1990 British port-town crime RPG: Frank Nowak inherits a minicab office, Mickey's, in the Hook, Meridian, and rises through crime while a living town watches, remembers and talks). Clone: /home/claude/ledger, branch lane-2026-11 (checked out). Do not commit, push, pull or switch branches. Do NOT edit any blueprint chapter, data file, story-lane file, CHANGELOG, BLUEPRINT-STATUS.json or the queue yourself: write your edits into your own output file in the exact edit format below; the main session applies them by script, in order. Create files only in your own folder: production/lane/blueprint/questions/measure-followup-2026-12/work/<your letter>/.

## Why
The measure (item 10, production/lane/blueprint/questions/MEASURE-2026-12.md) found the design does not close: of 40 blind questions 27.5% (strict) had a build-level gap against a target under 5%, and 247 old questions still fall short with owner "rule now". His ruling of 30 Nov 15:10: the measure decides when design closes. Item 10b closes these gaps at the rule, then the design is measured again by fresh blind questions. Your mends are what those new questions will test, so close the class, not the single case.

## Authority (highest first; within one rank the newer wins)
1. canon.md and RULINGS.md on wip, read-only. Read both in full FIRST: git -C /home/claude/ledger show origin/wip:canon.md and git -C /home/claude/ledger show origin/wip:RULINGS.md (never check out wip).
2. production/lane/helper/JAFAR-DECISIONS-28-29-NOV.md (D1 to D18; D16 depth follows play).
3. The story lane (production/lane/story/paper/ and scenes; production/lane/story/frame/) outranks helper files and, on its own cards and scenes, the blueprint (his decision 11).
4. The blueprint: production/lane/blueprint/BLUEPRINT.md, BLUEPRINT-01 to -12, foundation/FOUNDATION.md (the eight laws in A.1, shared data B.0 to B.8), the data files in production/lane/blueprint/data/, and the files the chapters name as adopted (economy/, experience/, story-engine/, combat/, system-passes/adopt/). The lines headed "Measure (item 10, 1 Dec 2026):" are the newest mends; build on them.
5. His open picks, carried as recommended pending his word (write nothing that depends on the other answer): M7 the close names the businesses he still holds when Mickey's firm falls (yes); M10 swallowed poison by the body table, never a spectacle (yes); item 8's P1 to P7 as recommended; item 9 Rules only, no Propose arm.

## Laws of the mend (binding)
- Close at the rule, never the case: find the general rule (G01 to G32, R01 to R23, or a named rule set) the gap sits under, and make that rule cover the whole class the question belongs to. Prefer fewer, more general rules: widen an existing rule before adding one; one new line that closes five rows beats five lines. A rule that cannot name its law (FOUNDATION A.1) is not a rule.
- Depth follows play (D16): model in full only where it changes the player's choices or what happens next; otherwise state a simple fact; past the model the world answers in character, with a sensible limit. "A simple fact" is a valid close if it is written down where a builder will find it.
- One home per fact: write the rule once, where it belongs (the G rule in BLUEPRINT-12, or the chapter part that owns the system), and if the text lives in a chapter, add a one-line pointer under the G rule ("Follow-up (item 10b): see 2.x.y."). Never copy the same rule into two places.
- Each new or widened line starts "Follow-up (item 10b, 1 Dec 2026):", names its law (L1 to L8) and its stage where it adds build work (stages in production/lane/build-plan/STAGES.csv; S01 to S41), and carries no number on screen (no meters, no reputation numbers). Balance figures are first values to run; money figures follow economy/ECONOMY-PASS-2026-12.md or are marked "first value to run".
- Within canon and his rulings, always: no alcohol or gambling shown or spoken of; no children anywhere; tobacco allowed; no torture or cruelty as spectacle; a car hurts but never kills, and only the player's car strikes anyone; courting is a date, women only for Frank, never anything sexual; drugs off-screen, never a verb; police corruptible as individuals; nothing ends or ruins a playthrough (always a way back); no new places (30 Nov: businesses elsewhere are Ledger facts only); no town-wide events but canon's; no new system without its place. Already settled, simply applied: CR-1 (religion never a mechanic), CR-12 (Mickey's people never go to the police), E-3 (the firm is never lost whole), X-10 (no new town-wide events). A mend that would need a canon, scope or money change is not written: put it under "For the advisor" with a recommendation.
- Research: where a mend rests on a 1990 fact or law, read it at source. Web rule (binding): find every page with WebSearch and fetch only addresses that appear in your own search results in this session; never fetch an address taken from a file, a note, memory or another session, and never build, guess, shorten or edit an address yourself (API and query-string addresses included); if a page never comes back from a search, do without it and mark the claim unread. Primary sources read in full, never from snippets; each claim with link and date read; unconfirmed claims marked unverified. Already read at source: production/lane/blueprint/depth/STEP2-SOURCES.md.
- Plain words, British spelling, no em-dashes, no italics. Keep the blueprint's style; keep edits small; never rewrite unrelated text.
- Regression: production/lane/blueprint/reviews/CHAOS-REGRESSION-2026-12.md names the rules each row exercises. Re-trace every row your mend touches: none may stop being all H. Say which you re-traced.

## Your input
Your rows: production/lane/blueprint/questions/measure-followup-2026-12/work/ROWS-<letter>.csv. Columns: id, batch, set (rulenow = owner "rule now" on the strict count; +both = both judges call it short and rule now, the 137 that go first; +dispute = the judges named different owners, settle the owner; +loopsmissing = missing and owned by the loops, route it), strict verdict, rule, the question, and each judge's verdict|owner|rule|short|parts|note. You may also read the judges' notes in production/lane/blueprint/questions/measure-2026-12/step1/ for your rows. Your task adds named items (contradictions, blind misses, missing rows); those come first.

Order: 1) your named items; 2) rows marked +both; 3) the other rulenow rows; 4) +dispute rows; 5) +loopsmissing rows.

For every row decide one outcome:
- mended: your edit closes it (give the mend id). Trace the question through the mended text step by step in one line.
- answered: the blueprint as it stands already answers it (the stricter judge missed a part); cite the part and trace it in one line. Use this only when the trace is real.
- re-owned: the gap is not build-shaping (his ruling of 24 Nov: before stage 1 only build-shaping gaps close; content gaps go to the loops); give the settled owner (data, story lane, loops, measure, him) and one line why. For +dispute rows say which judge's owner stands and why; if the settled owner is "rule now", mend it.
- out: canon or a ruling puts it out; cite it.
- routed (for +loopsmissing): owner loops confirmed (or changed with reason) and one line for the loops' list: what content is owed, in plain words.

## Output: production/lane/blueprint/questions/measure-followup-2026-12/work/<letter>/MENDS-<letter>.md
1. Summary: counts by outcome, number of mends, named items settled.
2. Named items: one section each: what the parts say, the settlement, the mend id, and for a contradiction which source wins and why.
3. Mends: one section per mend: id (<letter>-M01 ...), rows it closes, law, Rules: line, stage, sources, and the edits in this exact form (applied by exact string replacement; OLD must occur exactly once in the file as it stands now; prefer OLD = one whole existing line you insert after, with NEW = that same line followed by your new lines; for a replacement, OLD = the exact sentence):
<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
exact existing text
<<<NEW>>>
replacement text
<<<END>>>
Seven menders work at once on different areas (A police and justice; B rivals, crew, ties and the arc; C things, doors, harm and vehicles; D sight, marks and the crowd; E talk, gossip and reading Frank; F the firm, businesses, cab trade and places; G interface, assists, saves and technical rules). Anchor only inside the rules and parts of your own area. If a row needs a change in another area's part, write it under "Hand-overs" (the main session settles it) instead of editing. Never anchor on a line headed "Measure (item 10" or "Follow-up (item 10b" that another area may also extend; anchor on the line before or after it.
4. The triage table, as a CSV block (also saved as work/<letter>/TRIAGE-<letter>.csv): id,set,outcome,owner_settled,mend_id,cite,line (line = the trace, the reason, or the loops line).
5. Changelog lines ("- 2026-12-01 measure follow-up (item 10b, <area>): <what changed> (rows: ...)"), regression rows re-traced, Hand-overs, For the advisor (empty if none).
Finish by re-reading every edit once for law, Rules: line, stage, canon and the style rules, and checking each OLD occurs exactly once (grep -c). Your final message: the output file path and five lines at most (counts, any hand-over or advisor point).

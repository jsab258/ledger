# Judge brief: questions answered against the LEDGER blueprint (the measure, queue item 10, step 1 and step 2)

You are one of two independent judges. Another judge answers the same questions without seeing your work; do not look for it.

## The game in four lines

LEDGER is a third-person crime RPG for PC, set in Britain in autumn 1990, in the Hook, the old port district of a fictional port town called Meridian. Frank Nowak inherits his late uncle's minicab office (Mickey's), a half-dead outfit and a book of bad debts, and can rise through crime while a living town watches, remembers, gossips and talks live. The deterministic rules decide every outcome; language models only classify. The design lives in one blueprint.

## Your job

For each question in your input file, say how well the blueprint as it now stands answers it, cite where, and if it falls short say what is still short, under which rule it sits and who owns the fix. Judge the design, not your taste: you are not asked whether the answer is good, only whether the blueprint states it.

## Where the design is (read in this order; you may read anything listed here)

1. production/lane/blueprint/BLUEPRINT.md (the index and the lines that bind every part).
2. production/lane/blueprint/foundation/FOUNDATION.md (the eight laws in A.1, the shared data B.0 to B.8).
3. production/lane/blueprint/BLUEPRINT-12-general-rules.md (the general rules G01 to G32 and his decisions 1 to 38).
4. The chapters production/lane/blueprint/BLUEPRINT-01-hands.md to BLUEPRINT-10-shipping.md (parts numbered 1.x.x to 10.x.x; BLUEPRINT-02 is the town, BLUEPRINT-03 the story with the story engine at 3.1.7, BLUEPRINT-07 the game's shape with the fail-forward rules at 7.18). BLUEPRINT-11 lists conflicts (what won) and gaps.
5. The data: production/lane/blueprint/data/ (JSON files the rules read).
6. Files the chapters name as adopted designs, when a part points to them: production/lane/blueprint/economy/ECONOMY-PASS-2026-12.md, production/lane/blueprint/experience/, production/lane/blueprint/story-engine/, production/lane/blueprint/combat/, production/lane/blueprint/system-passes/adopt/.
7. The story lane, which outranks helper files: production/lane/story/paper/ (SPINE-CARDS.md, SIDE-CARDS.md, CAST.md, CAST-CHANGES.md, scenes/) and production/lane/story/frame/STORY-FRAME-2026-11-26.md.
8. Canon and his rulings outrank everything, read-only: in the clone run git fetch --depth 1 origin wip, then git show FETCH_HEAD:canon.md and git show FETCH_HEAD:RULINGS.md. Never check out, commit to or push wip. His decisions of 28 and 29 Nov: production/lane/helper/JAFAR-DECISIONS-28-29-NOV.md (they outrank helper files).

Search is fine and expected (grep the chapters for the words in the question). The chapters are long: find the parts, then read each part you cite in full.

## You must never read

- Anything under production/lane/blueprint/questions/ except your own input file (it holds earlier verdicts on these same questions; reading them spoils the measure).
- production/lane/blueprint/foundation/REANSWER.csv and REANSWER.md.
- Any file under production/lane/blueprint/questions/measure-2026-12/ other than this brief and your own input file, including the other judge's output.
Nothing on the web: this is a reading job.

## Verdicts (one per question)

- well: the blueprint states the behaviour, by a part, a general rule or data, so a builder could build it without inventing the mechanism; a general rule counts only if you can trace the question's case through it step by step (name the rule and the step). Missing numbers that the blueprint marks as "first values to run" or "set by data" do not stop a well.
- partly: the mechanism is there, but a link, a case, a value the rule needs, a person, a line or a place is unstated, so a builder would have to invent part of it.
- missing: nothing in the blueprint answers it.
- contradictory: two parts, or a part and canon or a ruling, give different answers.
- out: canon or his ruling puts it out of the game (say which); a question whose premise breaks the content rule (alcohol, gambling, children, sexual content) is out.

## For each shortfall (partly, missing, contradictory)

- short: one plain line saying what is still unstated.
- rule: the law (L1 to L8) or general rule (G01 to G32, or R01 to R23 where the blueprint uses them) or named rule set (for example 3.1.7 rule 12, 7.18 rule 4) under which the gap sits. Use "new" only if no existing law or rule can carry it, and say in the note what the new rule would need to say.
- owner, one of:
  - rule now: a design gap in a rule or record that shapes the build (a structure, a system, a missing general rule, a contradiction); must be mended before stage 1.
  - data: a value, row or table entry the data step fills before its stage.
  - story lane: a card, a scene, a line for a named person.
  - loops: content or depth after the stage builds (lines, extra places, polish); his ruling of 24 Nov sends content gaps to the loops.
  - measure: only measurement or play can answer it (a reference game, the built game, the bots).
  - him: canon, scope or story only he can decide.
- class: build (changes how the game is built) or content (numbers, lines, scenes, measuring).

## Output

Write one CSV, UTF-8, with a header row and exactly these columns, one row per input question in input order:

id,verdict,parts,short,rule,owner,class,note

- parts: the blueprint part numbers, rule ids or file names you cite, separated by semicolons.
- note: at most 30 words; for a well, the trace in brief.

Then a short notes file (at most 300 words) beside it: any contradiction between blueprint parts you met (part against part), any question you could not judge and why, and how long the job took. No other files; do not edit any file in the repository; do not commit or push.

Plain words, British spelling, no em-dashes, no italics. The game's content rule binds your wording: no alcohol or gambling, no children, courting is a date and never anything sexual.

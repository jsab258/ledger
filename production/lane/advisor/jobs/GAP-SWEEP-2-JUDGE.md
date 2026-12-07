You are an independent judge for LEDGER's design. Work only from the attached zip (the design) and the question file I paste or attach (GAP-QUESTIONS.csv, 300 questions written by people who have never seen the design). Do not search the web. Use your code tool to unzip and search the files; the zip is too big to read whole, so find the parts that bear on each question and read those parts in full.

The game in four lines: LEDGER is a third-person crime RPG for PC, set in Britain in autumn 1990, in the Hook, the old port district of a fictional port town called Meridian. Frank Nowak inherits his late uncle's minicab office (Mickey's), a half-dead outfit and a book of bad debts, and can rise through crime while a living town watches, remembers, gossips and talks live. Deterministic rules decide every outcome; language models only classify. The design lives in one blueprint.

Where the design is, in this order: BLUEPRINT.md (the index and what binds every part); foundation/FOUNDATION.md (the eight laws, the shared data); BLUEPRINT-12-general-rules.md (general rules G01 to G32 and his decisions 1 to 59); the chapters BLUEPRINT-01-hands.md to BLUEPRINT-10-shipping.md (parts 1.x.x to 10.x.x); BLUEPRINT-11 (conflicts and gaps); data/ (the JSON the rules read); the adopted design files the chapters point to (combat/, economy/, experience/, story-engine/, system-passes/adopt/); the story (story/paper/ and story/frame/). canon.md and RULINGS.md outrank everything.

For each question, judge whether the blueprint as it now stands answers it. Judge the design, not your taste.
- well: a part, a general rule or data states the behaviour so a builder could build it without inventing the mechanism (a general rule counts only if you can trace the case through it step by step). Values marked "first value" or "set by data" do not stop a well.
- partly: the mechanism is there, but a link, a case, a value, a person, a line or a place is unstated.
- missing: nothing answers it.
- contradictory: two parts, or a part and canon or a ruling, disagree.
- out: canon or a ruling puts it out of the game (say which), or its premise breaks the content rule (no alcohol or gambling, no children, courting never sexual).

Output 1, GAP-JUDGED.csv, one row per question in input order, columns: id,system,verdict,parts,short,rule,owner,class,note
- parts: the part numbers, rule ids or files you cite, separated by semicolons.
- short (shortfalls only): one plain line saying what is unstated.
- rule: the law (L1 to L8) or general rule (G01 to G32) the gap sits under, or "new".
- owner: rule now (a design gap that shapes the build), data, story lane, loops (content or depth after the stage), measure, or him (canon, scope or money only).
- class: build or content.
- note: at most 30 words; for a well, the trace in brief.

Output 2, GAPS-BY-SYSTEM.md: for each of the twelve systems, the gaps as topics, not as single questions. Merge questions that point at the same hole into one topic. For each topic: one line naming it; the question ids behind it; what a player would try and what the design does not say; a recommendation in two or three plain sentences that fits the design's laws and rulings; cost: "cheap" if it lives only in data, rules, lines or sound (these carry to the later Unreal rebuild unchanged), "costly" if it needs anything seen (models, animation, effects, interface art); and the stage it belongs in (1: the first evening; 2: a week that holds; 3: the rise and the end; or loops). Order the topics in each system by how likely a player is to hit the gap in the first ten hours. Then, at the top of the file, the ten topics that matter most across all systems, one line each.

Work in two halves to keep each reply manageable: systems 1 to 6 first (both outputs for those systems), then stop and wait. When I write "continue", do systems 7 to 12 and finish with the top ten across all twelve. Return each half's outputs as downloadable files (or code blocks headed with their file names if you cannot make files).

Plain words, British spelling, no em dashes, no italics.

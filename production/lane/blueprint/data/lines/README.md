# lines/ (blueprint data file 10)

Made 24 Nov 2026 by the data-build wave 2 job. Every spoken or written line is a record (TECH-PLAN section 3): id, who (a people id or a speaker kind), situation, text, words, once (day, week, game or never), tokens, src. The record carries its own cool-down.

| File | What | Lines | Written | TO WRITE |
|---|---|---|---|---|
| shared-street.json | the street's shared lines by speaker kind (converted from the cloud week's bank), plus TO WRITE records for greetings by regard, everyday remarks, neighbours, at work, a man down, the knowing ladder and talk of his deeds | 1322 | the converted lines | one record per kind and bank |
| own-<person>.json | one file per person who keeps own lines: 60 for the twelve most seen, 30 for the rest (FIT-L01) | 55 files | 384 (Ron, Darren, Father Walsh, June) | 1800 lines over 51 people |
| directions.json | landmark direction lines for the way and chases (GV-03) | 163 | all | none |
| frank.json | Frank's approved suggested lines and the frame's fixed lines | 58 | all | none |
| story.json | story-carrying lines: the frame's sample lines, and every story bank as TO WRITE | 33 | 21 samples | 12 banks |

Rules kept: the lead is Frank (greeting.tom became greeting.frank, greeting.tommy became greeting.frankie; Tom in any text became Frank). Sheila, Alison and Ada keep the shared lines (3.6.3). Own lines once a day; shared once a week per street. Every written text passes content-words.json (checked by tools/wave2/build_lines.py).

Own lines are not mass-written here: their quality is the story lane's.

The condition field (job w1b, 1 Dec 2026): a line that holds only on certain days or after something in the story carries "when": {"from_day", "until_day", "from_week", "until_week", "days", "story", "path"}, every key optional and every key given must hold. Days are mon to sun and weeks 1 to 7; a day with no week means week 1 (stage 1), so {"from_day": "tue"} is from Tuesday of week 1 on and {"until_day": "fri"} is until Friday of week 1; "days" lists weekdays the line holds on every week (Grace shut Monday to Thursday after three). "story" names story states (things that have happened or are known, such as envelope_down) and "path" names the route taken at a fork (such as f1_driven, envelope_seized); both are all-of lists whose ids, with what each means and what sets it, live in line-situations.json (story_states, paths). The game reads "when"; the "for" note stays as the writer's note, and "conditions" (standing, regard, time, weather, deed) still applies beside it. tools/wave2/check_wave2.py checks the keys, days, weeks, order and ids, and stage 1's line screen fails a "for" that names such a condition without a "when". Details: production/lane/writing/stage1/drafts-w1b/CONDITION-FIELD.md.

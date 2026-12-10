# D08 The cause in the Ledger: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the design gap of story N14 The cause is said (production/lane/build-plan/NEW-STORIES.md lines 293 to 305, and design gap 14 at line 24): "the Ledger has no place or line shape for a cause". STAGE2-READINESS-1 gap 6 (branch pc2/stage2-readiness, line 122) lists it as "the cause's place in the Ledger (N14)". The BLUEPRINT-11 lines that bear on it are 545 and 1176 (2.4.4 holds for week one only); the rule itself, R08, is D10's.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: Ledger v2's full text (production/lane/helper/design-drafts-v2/DESIGN-DRAFT-LEDGER-v2-2026-11-28.md, only its headings); the prototype's ledger code named in ledger-texts.json's sources; 2.14.2's "cause deed" lines in full; 6.2.4 to 6.2.8.
2. Since N14 was written (30 Nov), BLUEPRINT-06 6.1.3 gained a follow-up (item 10b, 1 Dec; line 39) that designs who says a cause and that "the Day book writes each consequence with its cause as Frank holds it". So the place is half settled; the line's shape, its links, its life after the consequence ends and its data are not. This file does only those.
3. A conflict found: 6.1.3's follow-up says a cause line is "struck and rewritten when he learns better"; 6.2's follow-up of 7 Dec (line 75) says that when an answer disagrees with what Frank holds both are written and only the player strikes. This design follows the later line; story choice 1.
4. First values: the 22-word line (ledger-texts.json voice, line 21 onward, already sets it); the fold after two lines; the guess's 14-game-day look-back.
5. Not yet reviewed by a fresh helper against its sources.

## The part

- What it is: the consequence line, one kind of line in the Ledger that carries a consequence that reached Frank and, beside it, its cause as Frank holds it; with its link to the cause's own line, its place on the pages it bears on, and its life after the consequence ends.
- No new part id. It extends 6.2.2 Day book (BLUEPRINT-06 line 87), the line's home; shows on 6.2.1 People (line 78) and 6.2.3 Open (line 97) by 6.2's rule 4 (a line appears on every page it bears on and is written once, line 63); and gives 6.1.3's follow-up (line 39) its written form. It proposes adding the design below to 6.2.2 as a follow-up line, "the consequence and its cause".
- The rule above it is R08 (D10). The record below it is FOUNDATION B.5's caused_by field (table 1) and B.8's history.
- Stage 2 stories it serves: N14 first (the four consequences); S20 (fares go to the other firm after a hit driven off, "Pauline says a regular rang the other firm", ONE-SHOT-PROMPT.md line 378 onward); S21 (Ada cooler after a missed tea); S10 (people say they were asked about the window, Ellis's stage one); S23 (the rent missed and its cost said); S24 (people tell Frank they were asked); N12 (a price under or at the board, said aloud); N11 and N10 where an arrest or a night held is the consequence. Stage 1 already writes week one's cases (STAGES.csv line 429, 6.2.2 stage 1).

## How it works

1. What counts. A consequence is an act toward Frank, or a change to something of his, that the Core wrote with a caused_by (FOUNDATION B.5 table 1): the kinds 6.1.3's follow-up lists (a refusal, a lost holding, a missed due, a beating, an arrest, a door shut, a price up, a step failed), plus a cooler greeting and a run of lost fares. It becomes a line only when it reaches Frank by law 1: he saw it, was told it or read it.
2. The line's shape. One line, at most 22 words (ledger-texts.json voice), in Frank's elided first person, in two halves: the what, as he holds it, then the why, as he holds it. The why takes one of four forms, set by how he came by it (6.2's rule 2, sure levels in ink or pencil):
   - Said by the one who did it: ink. "Hook Stores would not serve me. The grocer: not after the shelf, Tuesday."
   - Said by someone else: pencil, "they say". "Fares down today. Pauline says a regular rang the other firm: one of ours knocked a woman down."
   - Frank's own guess: pencil, "a guess". "Ada short with me. A guess: Wednesday's tea."
   - Not known: the what alone, in ink, with the speaker's word if he gave one. "Grace kept her back room shut to me. She would not say why."
   The names and the shop above are illustrations; every word is the template's (Data). Where the speaker's own words fit the 22, they are quoted; otherwise Frank's shorthand gives them.
3. The link. Where the cause is a deed in Frank's own Day book (his own act, or an event he holds), the why ends with that line's day in his shorthand ("the shelf, Tuesday"). With the consequence line chosen (key.ledger_move), Find (key.ledger_find: F on keys, X on the pad; verbs.json line 2644) turns to that day with the cause's line chosen. This is 6.2's rule 5 (find by date) reached from the line, so no new key (unconfirmed that the keeper reads it so; see For him). A cause with no line of its own (a deed he only heard of) names the teller and the day he heard it.
4. One cause, one line. The why names one cause, the one the speaker holds; where a cause was itself a consequence, its own line carries its own cause, so a chain is read a step at a time by the link. Two causes said by two people are two lines, each at its strength (rule 7).
5. Where else it shows. On the People entry of whoever did it (6.2.1), as a short line beneath what Frank holds of him ("Won't serve me: the shelf"); on the teller's entry only as the source of a told cause. On Open (6.2.3) only when the consequence leaves something to settle (a due missed, a door shut that a word or amends could open), with the why in brackets. On Money in words (6.2.4) when it moves money (the rent's cost). Nothing new is shown on the other pages.
6. A run of the same consequence folds. Lost fares or a shop refusing day after day: the first two days are their own lines; after that one line stands in Frank's words ("Fares still short. Same talk: the woman knocked down"), as 6.2.3's repeated dues fold (line 122). It steps out again, said the day it changes: worse, better or with a new cause.
7. A different cause later. When a stronger or newer holding gives another cause, it is written as a new line beside the first, each at its own strength, and neither is struck until the player strikes one (6.2's follow-up of 7 Dec, line 75). The same cause arriving stronger (a guess now said by the one who did it) inks the pencil over and keeps both (6.2's rule 2). The book never says which cause is right.
8. When the consequence ends. A new line records the end ("Hook Stores served me again"), and the first line gains in its margin "Over, Monday" with the day. The why is never ruled off or struck by the ending: the cause stays after the consequence ends (N14's third Must happen line). The People entry keeps it as a past line ("Would not serve me for a week: the shelf").
9. The guess. Where nobody who holds the cause meets Frank within a game day of the consequence reaching him, the belief line (6.1.3) shows Frank's guess and the Day book writes it in pencil. The guess reads only Frank's own holdings, never the consequence's caused_by (law 1): among the deeds he holds of his own from the last 14 game days (first value) whose target, place or thing touches the person or business behind the consequence (that person, his kin or household as Frank holds them, his premises), the heaviest by label size (FOUNDATION B.3), then the most recent. None found: "Don't know why", in ink, and the line waits for a cause. A guess can be wrong, and is shown as a guess.
10. What the line opens. A consequence line whose why names a person is material for talk (6.2's rule 7): at that person, the suggested lines offer the matter ("About the shelf") and, where Frank holds the deed as his own, an amends (G07; FOUNDATION B.3 rule 5). Nothing in the line acts by itself (law 8).
11. The line is a view. It is rendered from Frank's holding of the consequence deed and the holding that carried its cause (6.2's rule 1), never a stored text; a lost or burnt Ledger loses its past lines from that book only (6.2's Ledger as an object, line 62).
12. Words make nothing true. A cause voiced by the wording model that the speaker does not hold writes nothing but that person's word, struck once Frank finds nothing behind it (law 1; FOUNDATION B.5 line 356). It is never a consequence line's why.

## Standard

- Pass: every consequence that reaches Frank is a Day book line with a why within a game day of reaching him, or "Don't know why" with a guess or the speaker's word. Test: S: N14 from "S09 day" with its four deeds to the end of week two; C: every caused_by deed that reached Frank has a line, and none lacks the why form.
- Pass: the why's ink or pencil matches how he came by it. Test: S: the grocer says it himself (ink); Pauline tells it (pencil, "they say"); nobody comes (pencil, "a guess"); C: the three lines' sure levels.
- Pass: the guess never reads the hidden cause. Test: C: the guess function's inputs are Frank's holdings only; S: a seeded case where the true cause is a deed Frank does not hold, and the guess names another or "Don't know why".
- Pass: the link turns to the cause's line in one input from the chosen line. Test: S: choose the grocer's line, press Find; C: the Day book opens at Tuesday with the lift's line chosen.
- Pass: the cause stays after the consequence ends. Test: S: the grocer serves again a week on; C: the first line keeps its why, gains "Over" with the day, and the People entry keeps the past line.
- Pass: a different cause later is written beside and nothing is struck by the book. Test: S: Frank learns the regular left over a price; C: two lines, neither struck until the player strikes one.
- Pass: a run folds after two lines and steps out on change. Test: S: S20's driven-off branch for five game days; C: two lines, one folded line, one line when the fares come back.
- Pass: no number, count or marker. Test: H: every consequence line read on screen; no figure about reputation, no icon.
- Pass: every line fits 22 words. Test: C: the template check over every day_book row this file adds, filled with the longest names.

## Data

- Reads: production/lane/blueprint/data/ledger-texts.json (voice at line 21; belief_lines at line 2741; people_cards at line 3177; day_book at line 3808; open_items at line 4388); verbs.json: the read verb (line 824: "the text shown; facts go to the Ledger") and the controls rows key.ledger (line 1868), key.ledger_part (line 2632: "Turn the pages (People, Day book, Open)"), key.ledger_find (line 2644) and key.ledger_move (line 2668). The consequence line lives on exactly those three pages, so nothing waits on the stage 2 pages.
- Needs, named and not written:
  - ledger-texts.json day_book rows: db_consequence_said (ink), db_consequence_told (pencil), db_consequence_guess (pencil), db_consequence_unknown, db_consequence_folded, db_consequence_over; each with a line_template and a struck_through_reason ("Struck by {first}: {why}" for the player's strike only).
  - ledger-texts.json: a consequence_kinds table, one row per kind of rule 1, each with its what template ("{place} would not serve me", "Fares down today"); a belief_lines row bl_cause_guess; a people line set people_cause_lines (sure, thinks so, a guess).
  - FOUNDATION B.5 table 2 (holdings): a cause slot on the version of a holding of a consequence (the cause deed id as the teller holds it, the teller, the strength), written by talk when the cause is said; or none. This is the one save change, and it is a slot on an existing table.
  - tune.json: ledger.consequence_fold_after (2), ledger.cause_guess_lookback_game_days (14). First values.
  - line-situations.json: the speaker's cause line per consequence kind and speaker kind, owed to the story lane as 2.4.4's line bank already is (BLUEPRINT-02 line 326).

## Rules by id

- Law 1 (knowing): the why is only what Frank holds, at the strength he holds it (rules 2, 7, 9, 12).
- Law 6 (recovery): a failure is said by a person and kept in the Ledger (FOUNDATION A.1 law 6); the line opens an amends (rule 10).
- Law 8 (the player): the book is read, never used to act; no meter (rules 10, 11).
- R08 the cause is said: the rule this line serves (D10).
- R05 a record is a holder: the Ledger is a record and a thing (rule 11).
- R03 independent seers count once: two tellings of one cause from one origin are one why.
- G01 Frank as a source of talk and G02 overheard talk: how the cause reaches him.
- G03 every claim weighed: the player weighs two causes himself (rule 7).
- G07 regard by amends: the amends the line offers (rule 10).
- G24 assists change input or pace: the plain-print switch reads these lines too.
- R17 every expected act has a due time: a missed due is a consequence with its cause (6.2.3).

## Reference game method

- RimWorld's thoughts list and Disco Elysium's modifiers each show every item and where it came from: "do not summarise, enumerate" (production/research/emergent-story-legibility/SUMMARY.md). The consequence line is that pointed at the player: each consequence with its source, in words.
- Disco Elysium shows the whole sum with where each part came from, so the player never feels cheated (production/research/coverage-audit-disco-elysium/SUMMARY.md, "Show the working"). The guess and "Don't know why" keep that honest under law 1.
- Return of the Obra Dinn will not confirm a guess, so the player cannot click through names (production/research/holding-information/SUMMARY.md). Rule 7 takes the same stance: the book never says which cause is right.
- Shadow of Mordor's callback says the history to the face (production/research/lane/aaa-studies/MEMORY-SYSTEMS.md lines 17 to 29); the Ledger keeps what was said.
- How a shipped game's journal ties a consequence to its cause on the page: not researched.

## From S2's research

- production/research/lane/stage2/WITNESS-CONTAMINATION.md (lines 23 to 40): talk changes as it passes; people take on details from those they know, often without knowing it. It applies to rule 2's told form and rule 7: a cause said second hand may carry a borrowed or wrong detail, which is why it is in pencil and why a later, different cause is written beside it rather than replacing it.
- The other four files: none.

## Story choices for the advisor

1. Who strikes a wrong cause. 6.1.3's follow-up (1 Dec) has the book strike and rewrite; 6.2's follow-up (7 Dec, the hunt) has only the player strike. Recommendation: the player only, as the later line and the hunt (S21b, S34b) need it; the advisor amends 6.1.3's follow-up wording to match.
2. The speaker's words or Frank's. N14's examples are the speakers' own words. Recommendation: quote the speaker where it fits 22 words, else Frank's shorthand; the lane writes the speaker lines.
3. An amends offered from the line (rule 10). Recommendation: yes, offered only at the person the why names and only where Frank holds the deed as his; it is the fail-forward road law 6 asks for.
4. The guess at all. Recommendation: keep it (6.1.3 already decided it); with the 14-day look-back, a guess in pencil is often right and sometimes wrong, which suits Frank.

## For him

None, unless the keeper reads rule 3's Find on a chosen line as new interface: the gap sweep of 7 Dec (6.2's follow-up, topic 12.4, BLUEPRINT-06 line 74) leaves new Ledger interface to him. This design reads it as 6.2's existing find by date.

## Sources read

- production/lane/build-plan/NEW-STORIES.md lines 5 to 26 and N14 (lines 293 to 305); N10 to N13 headings.
- production/lane/blueprint/BLUEPRINT-06-interface.md: 6.1.3 and its follow-up (lines 33 to 40); 6.2 and its lines (lines 57 to 77, lines 62, 63 and 75 in particular); 6.2.1 (line 78); 6.2.2 (line 87); 6.2.3 and its follow-ups (lines 97 to 125).
- production/lane/blueprint/data/verbs.json: read (line 824); controls key.ledger (1868), key.reading, key.ledger_part (2632), key.ledger_find (2644), key.ledger_close, key.ledger_move (2668).
- production/lane/blueprint/data/ledger-texts.json: voice, belief_lines, day_book (every row), people_how_learned, ui.
- production/lane/blueprint/BLUEPRINT-02-town.md 2.4.4 (lines 315 to 328).
- production/lane/blueprint/foundation/FOUNDATION.md A.1 (lines 11 to 29), B.3 (lines 242 to 265), B.5 (lines 318 to 368), B.8 (line 409 onward).
- production/lane/blueprint/questions/angles/RULES-R01-R23.md R08 (lines 47 to 51).
- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md lines 545, 1176.
- production/lane/build-plan/STAGES.csv lines 425, 429, 430, 711.
- production/lane/ONE-SHOT-PROMPT.md S10, S20, S21, S23, S24 (lines 216 to 447).
- production/research/emergent-story-legibility/SUMMARY.md; production/research/coverage-audit-disco-elysium/SUMMARY.md; production/research/holding-information/SUMMARY.md; production/research/lane/aaa-studies/MEMORY-SYSTEMS.md lines 17 to 29.
- production/research/lane/stage2/WITNESS-CONTAMINATION.md (whole).
- production/lane/build-plan/STAGE2-READINESS-1.md on branch pc2/stage2-readiness, lines 57 and 122.

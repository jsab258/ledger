# D08 The cause in the Ledger: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the design gap of story N14 The cause is said (production/lane/build-plan/NEW-STORIES.md lines 293 to 305): its Rests on line (line 304) says "the Ledger has no place or line shape for a cause", and the list of design gaps (gap 14, line 24) says the Ledger has no place for one. STAGE2-READINESS-1 gap 6 (branch pc2/stage2-readiness, line 122) lists it as "the cause's place in the Ledger (N14)". The BLUEPRINT-11 lines that bear on it are 545 and 1176 (2.4.4 holds for week one only); the rule itself, R08, is D10's.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: Ledger v2's full text (production/lane/helper/design-drafts-v2/DESIGN-DRAFT-LEDGER-v2-2026-11-28.md, only its headings); the prototype's ledger code named in ledger-texts.json's sources; 2.14.2's "cause deed" lines in full; 6.2.4 to 6.2.8.
2. Since N14 was written (30 Nov), BLUEPRINT-06 6.1.3 gained a follow-up (item 10b, 1 Dec; line 39) that designs who says a cause and that "the Day book writes each consequence with its cause as Frank holds it". So the place is half settled; the line's shape, its links, its life after the consequence ends and its data are not. This file does only those.
3. Two conflicts found. 6.1.3's follow-up says a cause line is "struck and rewritten when he learns better"; 6.2's follow-up of 7 Dec (line 75) says that when an answer disagrees with what Frank holds both are written and only the player strikes. This design follows the later line (story choice 1). And N14 (line 299) has a teller who does not know the cause say a guess, where 6.1.3's follow-up has him say he does not know (story choice 5).
4. Only deeds carry caused_by (FOUNDATION B.5 table 1, lines 322 to 335). Some of N14's consequences are not deeds (a cooler greeting, lost fares, a price); rule 1 says where their cause comes from, and what stays open.
5. First values: the 22-word line (ledger-texts.json voice, line 21 onward, already sets it); the fold after two lines; the guess's 14-game-day look-back.
6. Reviewed by a fresh helper on 10 December; see the last section.

## The part

- What it is: the consequence line, one kind of line in the Ledger that carries a consequence that reached Frank and, beside it, its cause as Frank holds it; with its link to the cause's own line, its place on the pages it bears on, and its life after the consequence ends.
- No new part id. It extends 6.2.2 Day book (BLUEPRINT-06 line 87), the line's home; shows on 6.2.1 People (line 78), 6.2.3 Open (line 97) and 6.2.4 Money in words by 6.2's rule 4 (a line appears on every page it bears on and is written once, line 63); and gives 6.1.3's follow-up (line 39) its written form. It proposes adding the design below to 6.2.2 as a follow-up line, "the consequence and its cause".
- The rule above it is R08 (D10). The records below it are FOUNDATION B.5's caused_by field (table 1), B.5's holdings of tellings (table 2) and B.8's history.
- Stage 2 stories it serves, as job S3 re-derived them (production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md): N14 first (the four consequences); S20 (driven off, fares go to the other firm for some game days and Pauline says a regular rang it, line 251; which firm is open, S3's choice 16, lines 261 and 372); S21 (the tea left, Ada is cooler next day, line 279; the tea is an afternoon, spine S07, SPINE-CARDS.md line 126); S10 (the witness's statement moves Ellis's stage); S23 (the £18 short: two days' grace and a mark, said by Sheila, line 317); S24 (people Ellis asked tell Frank they were asked, line 336); N12 (a price under or at the board, said aloud); N11 and N10 where an arrest or a night held is the consequence. Stage 1 already writes week one's cases (STAGES.csv line 429, 6.2.2 stage 1).

## How it works

1. What counts, and where its cause lives. A consequence is something that reaches Frank by law 1 (he saw it, was told it or read it) and changes what he can do or get. Two sorts:
   - A consequence that is a deed (a refusal, an arrest, a beating, a missed due's missed deed, a door shut, a step failed: 6.1.3's list): its cause is the deed's caused_by (B.5 table 1, written by the deed writer).
   - A consequence that is not a deed: a cooler greeting (regard is recomputed from holdings, B.3, and writes no deed), a run of lost fares (a flow of bookings, BLUEPRINT-02 line 860, the demand rule's point 5, where Pauline says why), a price said at the counter (each business's own board, his decision 17). Its cause is the deed named in the telling that brings it: Ada's "You weren't at my table" is a telling deed whose held deed is the missed tea; Pauline's line is a telling whose held deed is the knock. Where no telling carries a cause, rule 9's guess applies.
   Open, not designed here: whether lost fares and a price raised should each write a deed with caused_by of their own (the demand rule's and the economy pass's call, not the Ledger's).
2. The line's shape. One line, at most 22 words (ledger-texts.json voice), in Frank's elided first person, in two halves: the what, as he holds it, then the why, as he holds it. The why takes one of four forms, set by how he came by it (6.2's rule 2, sure levels in ink or pencil):
   - Said by the one who did it: ink. "Hook Stores would not serve me. The grocer: not after the shelf, Tuesday."
   - Said by someone else: pencil, "they say". "Fares down today. Pauline says a regular rang the other firm: one of ours knocked a woman down."
   - A guess, Frank's own or a teller's said as a guess: pencil, "a guess". "Ada short with me. A guess: her tea, the other afternoon."
   - Not known: the what alone, in ink, with the speaker's word if he gave one. "The paper shop would not take my order. The woman would not say why."
   The names, days and shops above are illustrations; every word is the template's (Data). Where the speaker's own words fit the 22, they are quoted; otherwise Frank's shorthand gives them. Under N14's reading (story choice 5) the fourth form is reached only when no guess exists at all.
3. The link. Where the cause is a deed in Frank's own Day book (his own act, or an event he holds), the why ends with that line's day in his shorthand ("the shelf, Tuesday"). With the consequence line chosen (key.ledger_move), Find (key.ledger_find: F on keys, X on the pad; verbs.json line 2644) turns to that day with the cause's line chosen. This is 6.2's rule 5 (find by date) reached from the line, so no new key (see For him). A cause with no line of its own (a deed he only heard of) names the teller and the day he heard it.
4. One cause, one line. The why names one cause, the one the speaker holds; where a cause was itself a consequence, its own line carries its own cause, so a chain is read a step at a time by the link. Two causes said by two people are two lines, each at its strength (rule 7).
5. Where else it shows. On the People entry of whoever did it (6.2.1), as a short line beneath what Frank holds of him ("Won't serve me: the shelf"); on the teller's entry only as the source of a told cause. On Open (6.2.3) only when the consequence leaves something to settle (a due missed, a door shut that a word or amends could open), with the why in brackets. On Money in words (6.2.4) when it moves money (the rent short). Nothing new is shown on the other pages.
6. A run of the same consequence folds. Lost fares or a shop refusing day after day: the first two days are their own lines; after that one line stands in Frank's words ("Fares still short. Same talk: the woman knocked down"), as 6.2.3's repeated dues fold (line 122). It steps out again, said the day it changes: worse, better or with a new cause.
7. A different cause later. When a stronger or newer holding gives another cause, it is written as a new line beside the first, each at its own strength, and neither is struck until the player strikes one (6.2's follow-up of 7 Dec, line 75). The same cause arriving stronger (a guess now said by the one who did it) inks the pencil over and keeps both (6.2's rule 2). The book never says which cause is right.
8. When the consequence ends. A new line records the end ("Hook Stores served me again"), and the first line gains "Over, Monday" with the day in its margin. The margin already carries 6.2.2's open-matter mark (BLUEPRINT-06 line 93): when the consequence ends, its Open line leaves Open and the open-matter mark it set goes with it; a mark the player set himself stays until he clears it, and "Over" is written beside it in Frank's hand. The why is never ruled off or struck by the ending: the cause stays after the consequence ends (N14's third Must happen line). The People entry keeps it as a past line ("Would not serve me for a week: the shelf").
9. The guess. Where nobody who holds the cause meets Frank within a game day of the consequence reaching him, the belief line (6.1.3) shows Frank's guess and the Day book writes it in pencil; not before the game day is out. The guess reads only Frank's own holdings, never the consequence's caused_by (law 1): among the deeds he holds of his own from the last 14 game days (first value) whose target, place or thing touches the person or business behind the consequence (that person, his kin or household as Frank holds them, his premises), the heaviest by label size (FOUNDATION B.3), then the most recent. None found: "Don't know why", in ink, and the line waits for a cause. A guess can be wrong, and is shown as a guess.
10. What the line opens. A consequence line whose why names a person is material for talk (6.2's rule 7): at that person, the suggested lines offer the matter ("About the shelf") and, where Frank holds the deed as his own, an amends (G07; FOUNDATION B.3 rule 5). This is the way back law 6 and R19 ask for, and N05's fail forward made concrete. Nothing in the line acts by itself (law 8).
11. The line is a view. It is rendered from Frank's holding of the consequence (or of the telling that brought it) and the holding that carried its cause (6.2's rule 1), never a stored text. A lost or burnt Ledger loses its past lines from that book only (6.2's Ledger as an object, line 62): the new book has no past consequence lines, and the holdings behind them stand.
12. Words make nothing true. A cause voiced by the wording model that the speaker does not hold writes nothing but that person's word, struck once Frank finds nothing behind it (law 1; FOUNDATION B.5 line 356). It is never a consequence line's why.
13. Said on his return. Consequences that happened while Frank was held, in hospital or away (D10's rule 7) are written on the day they are said to him, each what half naming the day it happened ("While I was in, Tuesday: Lee's day passed"), each with its why in one of rule 2's forms.

## Standard

- Pass: every consequence that reaches Frank is a Day book line with a why within a game day of reaching him. Test: S: N14 from "S09 day" with its four deeds to the end of week two; C: every consequence that reached Frank has a line with a said, told or guessed why, and the run produces no "Don't know why" (N14 line 301).
- Pass: the why's ink or pencil matches how he came by it. Test: S: the grocer says it himself (ink); Pauline tells it (pencil, "they say"); nobody comes (pencil, "a guess"); C: the three lines' sure levels.
- Pass: the guess waits its game day. Test: S: no teller meets Frank for a game day after a refusal; C: the guess line appears after one game day and not before.
- Pass: the guess never reads the hidden cause. Test: C: the guess function's inputs are Frank's holdings only; S: a seeded case where the true cause is a deed Frank does not hold, and the guess names another or "Don't know why".
- Pass: a non-deed consequence takes its cause from the telling that brought it. Test: S: S21's tea left; C: Ada's line's why points at the missed tea held in her telling.
- Pass: the link turns to the cause's line in one input from the chosen line. Test: S: choose the grocer's line, press Find; C: the Day book opens at the day of the cause's line, with that line chosen.
- Pass: the cause stays after the consequence ends. Test: S: the grocer serves again a week on; C: the first line keeps its why, gains "Over" with the day, the open-matter mark goes with the Open line, and the People entry keeps the past line.
- Pass: a different cause later is written beside and nothing is struck by the book. Test: S: Frank learns the regular left over a price; C: two lines, neither struck until the player strikes one.
- Pass: a run folds after two lines and steps out on change. Test: S: S20's driven-off branch for five game days; C: two lines, one folded line, one line when the fares come back.
- Pass: a lost book keeps the holdings. Test: S: the book burnt; C: the new book has no past consequence lines, and holdings are intact.
- Pass: consequences while away are written on return. Test: S: a night held while a debt falls due; C: on release, a line naming the day it happened, with its why.
- Pass: no number, count or marker. Test: H: every consequence line read on screen; no figure about reputation, no icon.
- Pass: every line fits 22 words. Test: C: the template check over every day_book row this file adds, filled with the longest names.

## Data

- Reads: production/lane/blueprint/data/ledger-texts.json (voice at line 21; belief_lines at line 2741; people_cards at line 3177; day_book at line 3808; open_items at line 4388); verbs.json: the read verb (line 824: "the text shown; facts go to the Ledger") and the controls rows key.ledger (line 1868), key.ledger_part (line 2632: "Turn the pages (People, Day book, Open)"), key.ledger_find (line 2644) and key.ledger_move (line 2668). Money in words is also a stage 1 page (6.2's stage line, BLUEPRINT-06 line 73), reached by its tab (6.2's rule 5) rather than by key.ledger_part, whose act text names only three pages. So nothing here waits on the stage 2 pages.
- Needs, named and not written:
  - ledger-texts.json day_book rows: db_consequence_said (ink), db_consequence_told (pencil), db_consequence_guess (pencil), db_consequence_unknown, db_consequence_folded, db_consequence_over, db_consequence_while_away; each with a line_template and a struck_through_reason ("Struck by {first}: {why}" for the player's strike only).
  - ledger-texts.json: a consequence_kinds table, one row per consequence of rule 1 (deed or not), each with its what template ("{place} would not serve me", "Fares down today"); a belief_lines row bl_cause_guess; a people line set people_cause_lines (sure, thinks so, a guess).
  - FOUNDATION B.5 table 2 (holdings): a cause slot on a holding of a consequence (the cause deed id as the teller holds it, the teller, the strength), written by talk when the cause is said; or none. The existing version field (FOUNDATION line 344) carries the slots and details of the held deed itself, not a pointer to a second deed with its own teller and strength, so it does not suffice; pairing two holdings at render time without a pointer would guess which telling explains which consequence. This is the one save change, a field on an existing table.
  - tune.json: ledger.consequence_fold_after (2), ledger.cause_guess_lookback_game_days (14). First values.
  - line-situations.json: the speaker's cause line per consequence kind and speaker kind, owed to the story lane as 2.4.4's line bank already is (BLUEPRINT-02 line 326).

## Rules by id

- Law 1 (knowing): the why is only what Frank holds, at the strength he holds it (rules 2, 7, 9, 12).
- Law 6 (recovery): a failure is said by a person and kept in the Ledger (FOUNDATION A.1 law 6); the line opens an amends (rule 10).
- Law 8 (the player): the book is read, never used to act; no meter (rules 10, 11).
- R08 the cause is said: the rule this line serves (D10).
- R19 every holding has a floor and a way back: the amends road the line opens (rule 10).
- N05 every failure opens something (NEW-STORIES.md): the line names the person to go back to (rule 10).
- R12 one stated condition per person: consequences said on return from being held or away (rule 13).
- R05 a record is a holder: the Ledger is a record and a thing (rule 11).
- R03 independent seers count once: two tellings of one cause from one origin are one why.
- G01 Frank as a source of talk and G02 overheard talk: how the cause reaches him.
- G03 every claim weighed: the player weighs two causes himself (rule 7).
- G07 regard by amends: the amends the line offers (rule 10).
- G24 assists change input or pace: the plain-print switch reads these lines too.
- R17 every expected act has a due time: a missed due is a consequence with its cause (6.2.3).

## Reference game method

- Outer Wilds' ship log records what the player learns and draws the links between entries automatically, so the player does no pinning (production/research/holding-information/SUMMARY.md lines 45 to 58; production/lane/blueprint/prior-research/research-3-games-numbers-to-phase2.md line 121). Rule 3's link is that: a consequence line linked to its cause's line by the data, with no pinning by the player.
- RimWorld's thoughts list and Disco Elysium's modifiers each show every item and where it came from: "do not summarise, enumerate" (production/research/emergent-story-legibility/SUMMARY.md). The consequence line is that pointed at the player.
- Disco Elysium shows the whole sum with where each part came from, so the player never feels cheated (production/research/coverage-audit-disco-elysium/SUMMARY.md, "Show the working"). The guess and "Don't know why" keep that honest under law 1.
- Return of the Obra Dinn will not confirm a guess, so the player cannot click through names (production/research/holding-information/SUMMARY.md). Rule 7 takes the same stance: the book never says which cause is right.
- Shadow of Mordor's callback says the history to the face (production/research/lane/aaa-studies/MEMORY-SYSTEMS.md lines 17 to 29); the Ledger keeps what was said.

## From S2's research

- production/research/lane/stage2/WITNESS-CONTAMINATION.md (lines 23 to 40) covers co-witnesses borrowing details of an event, not causes. By analogy only (unconfirmed for causes), a cause said second hand may carry a borrowed or wrong detail; that fits rule 2's told form in pencil and rule 7's writing a later cause beside the first rather than over it.
- The other four files: none.

## Story choices for the advisor

1. Who strikes a wrong cause. 6.1.3's follow-up (1 Dec) has the book strike and rewrite; 6.2's follow-up (7 Dec, the hunt) has only the player strike. Recommendation: the player only, as the later line and the hunt (S21b, S34b) need it; the advisor amends 6.1.3's follow-up wording to match.
2. The speaker's words or Frank's. N14's examples are the speakers' own words. Recommendation: quote the speaker where it fits 22 words, else Frank's shorthand; the lane writes the speaker lines.
3. An amends offered from the line (rule 10). Recommendation: yes, offered only at the person the why names and only where Frank holds the deed as his; it is the fail-forward road law 6 asks for.
4. The guess at all. Recommendation: keep it (6.1.3 already decided it); with the 14-day look-back, a guess in pencil is often right and sometimes wrong, which suits Frank.
5. A teller who does not know the cause. N14 (NEW-STORIES.md lines 299 and 301) has him say a guess and say it is a guess, so that no consequence reaches Frank without a cause said; 6.1.3's follow-up (BLUEPRINT-06 line 39) has him say he does not know. Recommendation: N14's reading: the teller gives his own guess from what he holds, marked as a guess (pencil), and says plainly when he has none; the Standard's first line is written to N14.

## For him

None, unless rule 3's Find on a chosen line reads as new interface, like topic 12.4's items (BLUEPRINT-06 line 74, the gap sweep of 7 Dec, which leaves a Ledger search and a word page to him). This design reads it as 6.2's existing find by date.

## Sources read

- production/lane/build-plan/NEW-STORIES.md lines 5 to 26 and N14 (lines 293 to 305); N10 to N13 headings.
- production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md lines 244 to 372 (S20, S21, S23, S24 and the choices list); production/lane/story/paper/SPINE-CARDS.md S07 (lines 125 to 137).
- production/lane/blueprint/BLUEPRINT-06-interface.md: 6.1.3 and its follow-up (lines 33 to 40); 6.2 and its lines (lines 57 to 77, lines 62, 63, 73, 74 and 75 in particular); 6.2.1 (line 78); 6.2.2 (lines 87 to 96, line 93); 6.2.3 and its follow-ups (lines 97 to 125).
- production/lane/blueprint/data/verbs.json: read (line 824); controls key.ledger (1868), key.reading, key.ledger_part (2632), key.ledger_find (2644), key.ledger_close, key.ledger_move (2668).
- production/lane/blueprint/data/ledger-texts.json: voice, belief_lines, day_book (every row), people_how_learned, ui.
- production/lane/blueprint/BLUEPRINT-02-town.md 2.4.4 (lines 315 to 328); line 860.
- production/lane/blueprint/foundation/FOUNDATION.md A.1 (lines 11 to 29), B.3 (lines 242 to 265), B.5 (lines 318 to 368, lines 322 to 335 and 344 in particular), B.8 (line 409 onward).
- production/lane/blueprint/questions/angles/RULES-R01-R23.md R08 (lines 47 to 51).
- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md lines 545, 1176.
- production/lane/build-plan/STAGES.csv lines 425, 429, 430, 711.
- production/research/emergent-story-legibility/SUMMARY.md; production/research/coverage-audit-disco-elysium/SUMMARY.md; production/research/holding-information/SUMMARY.md (lines 45 to 58); production/lane/blueprint/prior-research/research-3-games-numbers-to-phase2.md line 121; production/research/lane/aaa-studies/MEMORY-SYSTEMS.md lines 17 to 29.
- production/research/lane/stage2/WITNESS-CONTAMINATION.md (whole).
- production/lane/build-plan/STAGE2-READINESS-1.md on branch pc2/stage2-readiness, lines 57 and 122.

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December and returned 14 findings (5 must-fix, 9 should); all 14 are applied. The main ones: caused_by belongs only to deeds, so rule 1 now names where a cooler greeting, lost fares and a price get their cause, and leaves open whether they should write deeds; Outer Wilds' ship log is cited for the link in place of "not researched"; N14's teller who guesses is story choice 5, and the first Standard line now requires no "Don't know why" in N14's run; the story examples now cite job S3's re-derived Must happen lines and spine S07; and the link test no longer fixes a day N14 never sets.

# The story fix, December 2026 (design queue item 10d)

Written 1 Dec 2026 by the q10d job, for his pick of 1 Dec 13:45 ("Solvable leak"), his challenge of 13:11 (an average of aspects is not an overall verdict) and his words: "If it's boring and predictable and all that, then all of our effort is for nothing." The design side of the same item is production/lane/blueprint/questions/FIX-ROUND-2026-12.md.

## Shortfalls first

1. The overall mark, by the checked reader of 23 November (three fresh Opus readers, nine disguised pages, the reader brief unchanged for its sections A to D): LEDGER second, second and fourth of nine; mean 8.2 of 10 against RDR2's 9.0. RDR2 was first for all three, and all three answered NO to "would its players rate it at or above the best story of the nine". LEDGER is not yet at the bar. The gap is 0.8 of a point (reader 7: 8.6 against 9.0; readers 8 and 9: 8.0 against 9.0).
2. The new sealed blind 40 misses strict: 7.5% (3 of 40), against under 5%; lenient 0% (FIX-ROUND-2026-12.md).
3. Still called boring: the tax inspector's five mornings, by two of three readers ("as a list of errands", "a final act made of errands and an audit"), and week six's three things by one ("crowded with fetch-and-deliver tasks"). The scene text now makes each morning a different kind of play and one goes wrong on its own (scene 17a), but the page readers saw could only say so in a sentence.
4. Still predictable, each named by one reader: the rival holding the day book at the end (reader 7), the fist fight on the quay's edge (reader 9), and the first night's line coming back at the search (reader 8).
5. The turn rose least of the five gaps: 5.7 to 6.3, still the lowest LEDGER aspect beside the opponent. Readers now see the clue-work (mystery 3.3 to 7.0) but still guess the ending's shape.
6. Readers of a summary, not of scenes: the eighteen key scenes with Frank's newly written lines were not read by anyone but their writers and this session; the readers saw one sentence saying his lines are written in all twenty-three. The overall mark is what the page earns, not the scenes.
7. RDR2's mark here (9.0 from all three) is below the 23 November readers' (9.3 to 9.5); against those readers LEDGER's gap would be 1.1 to 1.3. The readers' fit to players' rankings on the eight shipped games is 0.89 pooled (0.91, 0.78, 0.85), against 0.91 on 23 November: still fit, one reader weaker.
8. One model family throughout (the story, its writers, the summary and the readers: Opus 5.5), and paper, not play.

## 1. The overall mark

Method (fix-2026-12/overall/): the 23 Nov checked reader exactly (gtavi-story-working/BRIEF-NINE.md, the reader check's brief mended for nine pages, the ruler measure/MEASURE.md as context), three fresh Opus readers, each with its own shuffled letters (seed 20261201, LABELS.txt), the eight shipped games' disguised pages unchanged, and a fresh disguised summary of LEDGER after the fix (fix-2026-12/summary/S-LEDGER-2026-12-fix.md, 2,055 words, the 21 Nov format and disguise rules; it names two side stories and says plainly that Frank's lines are written in all 23 key scenes; one slip against the disguise rules, found by the review after the readers had read it: Kevin's line keeps the bookkeeper's surname, "It's the hill, Mrs Dunn" (left as read; no reader tied the page to this project)). No GTA VI page. After the reader's own four sections (marks, ranking, verdicts, recognition), and only then, each marked the fifteen aspects by the re-score's brief and wrote the predictable, boring, stop and strongest lines. Tally: fix-2026-12/overall/tally.py, TALLY.txt.

| | Reader 7 | Reader 8 | Reader 9 | Mean |
|---|---|---|---|---|
| RDR2 mark, place | 9.0, 1st | 9.0, 1st | 9.0, 1st | 9.0 |
| LEDGER mark, place | 8.6, 2nd | 8.0, 2nd | 8.0, 4th | 8.2 |
| Next best | GTA V 8.0 | Sleeping Dogs 7.5 | GTA IV 8.4, KCD2 8.2 | GTA V 7.7 |
| Verdict for LEDGER | NO | NO | NO | |

What the readers credit (their words): "built on people players would miss", "the doorman bond is built, tested and paid off in a cell passage and a handbrake", "the tea-things plan is a comic scene that works", choices that come back up to the endings. What holds it below the top: a lead whose past is never told (canon), the last two weeks crowded with fetching and the audit, the endings told in a few lines, a quiet scale "some players will call slight", and density. No reader recognised LEDGER (each named all eight shipped games at 90 to 98%); none would stop caring.

For comparison only, the fifteen aspects (means of three): mystery 3.3 to 7.0 (L.A. Noire 8.3); humour 7.0 to 8.0 (GTA V 8.7); the lead 7.3 to 8.3 (RDR2 9.3); the opponent 6.0 to 6.3 (RDR2 7.7); the turn 5.7 to 6.3 (Watch Dogs: Legion 8.0); moments 8.0 (RDR2 9.3); the ending 8.0 to 7.7 (RDR2 9.0); setting 8.0 to 8.3; side stories 8.0; pacing 7.7 to 7.3. LEDGER leads on the people, the bond, writing, play, pacing and choices. The average of aspects is not the verdict and is not used as one.

## 2. What was changed, in the story lane's own files

Scripts and scenes: fix-2026-12/ (edit_scenes_mystery.py, edit_cards.py), paper/scenes/10a, 10b, 16a, 17a, paper/frank-written/scenes/. Canon untouched; the fire's truth stays off stage.

(a) Mystery and the turn, his pick. The tip that brings the search is now a question the player can answer before a scene does. Who: Kevin Needham, the day driver, the Widow's eyes inside the firm (already so in side story 1), who gave Ron the lessons Frank skipped. On the Monday of week five Ellis pulls car one in on Dock Road with two of the Widow's cases in its boot, shuts the boot herself and lets him go for a word; over a tea in Grace's window he tells PC Garton where to read and blames car one's forty-two miles on Ron, who cannot drive; he signs nothing. Three leaks can be watched or heard of that week (Kevin on Monday, the radio blank heard by every set; Iveson at Ellis's car on Tuesday; Danny's taunting call booking car two to the station on Thursday). At the search Ellis says three things only one source had: the warrant sworn on Wednesday (so not Thursday's call), that no car moved for the ten o'clock line (only the drivers' sheets and the radio log held it), and the lie about the miles (Sheila: "Mr Kirby's on L-plates"). Planted from week one: Kevin's sheet at every count, "Car one, forty-two over again." "It's the hill, Mrs Dunn." Every clue is handled through book verbs: follow, wait, talk-ask (Grace, Garton, Pauline), read (car one's log on its hook), talk-claim (a guess). It is said to Frank's face at the yard in week six, from the gate ("It were you or the Widow, Mr Nowak. I've met the Widow."), with three written answers; a guess the player made earlier, in his own words to anyone, comes back from whoever heard it, and a wrongly named Danny says so on the quay. The provisional tip rule is settled by it (SPINE-CARDS S35's tip line; the fail-safes paragraph; frame section 5; HEADERS L12, L13, L15; CAST Kevin; side card D01). Test against "it changes who did it from details the player already handled": the loud rival, the likely suspect, only shouted; the answer comes from the Friday sheets, the Monday radio blank and the warrant's day. Kevin dead or held before the Monday: the tip is Ellis's constable at the counter, and that path has no inside answer.

(b) Humour. Scene 10a, the plan in tea things, a played comic set piece in the main line outside the lessons: the player lays the tray with his own hands (the general put), the way he lays it sets the Landing's way in and who brings the car, and every thing put down is answered (Sheila's stapler refused, Pauline's cup as car four, the sugar lump that will dissolve, the matchstick for the old man taken back off the tray).

(c) The lead. Scene 16a: the morning after the yard, Sheila hangs her coat by the door, and Frank asks somebody for something for the first time: "Sheila. Would you stop on. Through the five mornings. I can count a tin. I can't read thirty-one years." Her answer is read from her trust. The funeral tea's "Would you" is now the second ask. Frank's written lines are now in all 23 key scenes: the eighteen others written today by three writers to the brief the five were written to (fix-2026-12/BRIEF-FRANK-LINES.md; notes FRANK-LINES-NOTES-A to C), in story order, none named and left. He asks nobody for anything before week six; in week seven he asks rarely, at a cost (Ron to look round once at the court; Ron's hand on the quay; "Ron. Walk me down.").

(d) The opponent. Scene 10b, Remembrance Sunday morning at the counter: the town says Cammack's lads took the landing and Danny lets it be said, unless Frank's line changes how it is told; then he fixes the radio's hiss the way Mickey showed him and stands the two minutes on the next kerb up, cap off, as Mickey did every year (OR-11). New card S26b.

(e) The boring parts. Scene 17a writes the five mornings as five kinds of play (a knock at a door that will not open; a chase by night for car one's log; a break-in; a slow drive with the Widow in the back; a line at the counter), and Thursday's goes wrong without the player: a burst water main floods the Exchange and the invoice comes out of the boiler room with its ink run (graded thin; Christine's retyping is the only mend). Week six's three things are tied in time (S40's timing line, OR-05): the paper only on the Tuesday night, the man only on the Wednesday at seven, the load only on the Wednesday night from eleven, the same night the yard wakes; all three costs a man sent with the van.

## 3. The writing lane's stage 1

Stage 1 runs from the ferry to Wednesday night of week one. Nothing there changes. Kevin's stage 1 lines already fit the leak (his dinner "half twelve to quarter to two", now the hours on car one's log on the Monday; "Call it seven, for the bridge"; "I do Mrs Jensen's account runs. She's never once queried a mile."). His running joke belongs to the Friday count and later counts, outside stage 1. Lines owed later: Kevin's count joke and Monday radio blank as story lines, Garton's and Grace's answers about the Monday, and the lines this round's scenes mark owed.

## 4. Known gaps left

- Owed lines not written: the amends and broken-bond variants the headers already listed (L18, L21, L22), Hebden's and the line-on-Frank paths, the go-between's lines.
- Scene 15 (Frank-written) is now 2,748 words with Kevin's answer, above the 2,300 the five were written to.
- Scene 14 (one of the five kept Frank-written scenes, week five) has Frank's "If I found another way. Would you walk?" to Ron: a question of what Ron would do, an offer of a way out, not a favour asked for himself; kept as written.
- The forty-two-miles plant is in the Frank-written scene 09 (the scene of record for Frank's lines); the paper version of 09 does not carry it.
- A player may still ask a favour before week six by his own choice in side stories (D08's "ask the Widow's people to sort it"); the written first ask is scene 16a, and Pauline's "He asked" reads the office.
- Scene 10a's camera looks down on the counter, the game's only overhead shot; it needs the camera rule's yes in stage 2.
- The headers note 10a and 10b; the disguised summary, not the scenes, is what the readers marked.

## 5. Review

A fresh Opus reviewer checked this file, FIX-ROUND-2026-12.md and their evidence: see fix-2026-12/REVIEW.md.

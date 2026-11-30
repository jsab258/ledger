# The experience pass: the method at source (queue item 5, step 1)

30 November 2026, Swiss time. Written by the experience pass job. Plain research for the angles of the ten experience risks; it designs nothing by itself. Everything here was read through a fetch tool that returns a summary with short exact quotes (at most about 125 characters each), so no source below was seen as a complete printed page; quotes are exact, lists are as the summary gave them. Where that matters it is said.

## 1. Questions, written before searching

1. What do Desurvire's playability heuristics (HEP, CHI 2004) say, by category, about frustration and fairness, clear goals and what to do next, learning, pacing and boredom, control, saving, many ways to win, and story or talk? How were they validated?
2. What does PLAY (Desurvire and Wiberg, HCII 2009) add, and how was it validated?
3. In current games user research practice, how are frustration, confusion, aimlessness and onboarding failures found, and how is a problem judged serious (testers per round, severity, think-aloud, telemetry)?
4. What can automated or AI-agent playtesting measure reliably about experience, and what still needs people?

## 2. Sources read (all 30 November 2026)

- Desurvire, Caplan and Toth, Using heuristics to evaluate the playability of games, CHI 2004 extended abstracts: https://hci.rwth-aachen.de/materials/conferences/CHI2004/2p1509.pdf
- Desurvire and Wiberg, Game Usability Heuristics (PLAY) for Evaluating and Designing Better Games: The Next Iteration, HCII 2009, LNCS 5621: https://link.springer.com/content/pdf/10.1007/978-3-642-02774-1_60.pdf
- Games User Research methods article (author and date not shown on the page; weaker than a book or paper): https://gamesuserresearch.com/games-user-research-methods/
- A DiGRA paper on biometrics with observation in game testing: https://dl.digra.org/index.php/dl/article/download/520/520
- Agents for Automated User Experience Testing (arXiv 2104.06220, 2021): https://arxiv.org/pdf/2104.06220

Read by a reading helper (Sonnet 5.5) that searched and fetched under the first web rule; its quotes were checked for internal agreement here, not re-fetched (this session has no fetch tool of its own).

## 3. What they say

Q1, HEP (2004). 43 heuristics in four categories: game play 16, game story 8, mechanics 7, usability 12. Game play is "the set of problems and challenges a user must face to win a game." One wording came back exactly: game play 13, "The first player action is painfully obvious and should result in immediate positive feedback." The study ran a navigable (not playable) prototype of a game's shell: one evaluator applied HEP; four prospective users each had a two-hour one-to-one session, thinking aloud, with problems coded and given severity. Heuristics judged useful: story 6 of 8, usability 11 of 12, game play 7 of 16, mechanics 4 of 7. HEP found more problems in all; the user study found problems more specific to the game (terminology, pace); user testing stayed the benchmark. Unread: the other 42 wordings as printed.

Q2, PLAY (2009). Game play (enduring play; challenge, strategy and pace; consistency; goals; variety of players and styles; the player's sense of control); coolness, humour and emotional immersion; usability and mechanics (tutorial, status, feedback, terminology, burden on the player, screen layout, navigation, error prevention, story immersion). Wordings as returned:
- Frustration and fairness: "The game is paced to apply pressure without frustrating the players."; "The players should not experience being penalized repetitively for the same failure."; "Challenges are positive game experiences, rather than negative experiences".
- Goals: "The game provides clear goals, presents overriding goals early as well as short term goals throughout game play."; "The skills needed to attain goals are taught early enough to play or use later".
- Learning: "Player does not need to access the tutorial in order to play."; "Players should be given context sensitive help while playing so that they are not stuck".
- Pacing and tedium: "The players finds the game fun, with no repetitive or boring tasks"; "Any fatigue or boredom was minimized by varying activities and pacing during the game play."
- Control: "Players feel in control."; "The player's have a sense of control and influence onto the game world."
- Saving: "Player interruption is supported, so that players can easily turn the game on and off".
- Many ways: "The game is balanced with multiple ways to win."; "The game supports a variety of game styles."
- Story: "Game story encourages immersion"; no heuristic on dialogue came back.
Validation: 116 candidate principles; 52 gamers (54 recruited at a gaming conference) rated games of high rank (Metacritic 80 or more) against low rank (50 or less) in a survey of about 15 minutes; 48 of 116 differed at "p < .0004 (i.e., p = 0.05/116)", 16 more were suggestive. Not split by genre (strategy, action adventure and shooter questionnaires only). Unread: the printed numbering.

Q3, current practice. "A researcher will find it difficult to reliably observe more than one or two participants at a time."; usability testing "identifies where players don't understand what they are meant to do", which is "a failing of the game's ability to communicate, not the player's fault"; "Combining methods is very common when designing studies." On think-aloud: "Talking about what they are doing out loud may lead people to the right answer." The DiGRA paper recommends "a combination (mixed-method) of biometric and other typical approaches, such as observation and interview." Not found: any primary source on testers per round, severity scales or telemetry funnels; the Games User Research book (Drachen, Mirza-Babaei and Nacke, 2018), Hodent's talks and the big publishers' research teams were not reached.

Q4, agents. A 2021 agent framework scores valence and arousal by events and "can show UX related information at precise moments and locations"; its authors: "We do not defend such agents could, in the foreseeable future, completely replace testing with real users", and "The values here used are not yet an accurate representation of the affective response of a real user." A proof of concept: four maps, one game; the agent knew things a first-time player would not.

## 4. What this means for the ten risks (used in step 2)

The angles, each tied to its heuristic (the measure itself is the blueprint's, step 2):
1. Frustration: PLAY's "not penalized repetitively for the same failure" and "pressure without frustrating" (ER-08, ER-05; FF-06's another way within a game day).
2. Confusion: HEP's "first player action is painfully obvious"; PLAY's "context sensitive help ... so that they are not stuck" (ER-01, ER-03, ER-04, ER-12).
3. Invisible depth: PLAY's "skills needed to attain goals are taught early enough to play or use later" (ER-06, ER-09).
4. Aimlessness: PLAY's "overriding goals early as well as short term goals throughout" (ER-02, ER-10).
5. Tedium: PLAY's "no repetitive or boring tasks" (ER-14).
6. Flat pacing: PLAY's "fatigue or boredom ... minimized by varying activities and pacing" (ER-02, ER-07).
7. Feeling cheated: PLAY's "Players feel in control" (ER-05, ER-08, ER-11; a missed prompt never read as the harsher act).
8. Save anxiety: PLAY's "Player interruption is supported" (7.8's saving said; a stray Esc).
9. One best way: PLAY's "multiple ways to win" and "variety of game styles" (G25's three routes; G27).
10. Disappointing talk: PLAY's "Game story encourages immersion"; no dialogue heuristic, so the risk rests on the talk studies the experience draft read (Mehta and others 2007; Knickmeyer and Mateas 2005: ER-11) and on ER-04's written floor.

Three method lessons carried into the bots' brief: heuristics find more, players find the specific (so the bots and their judge are screens, and the playtests the blueprint already plans stay the benchmark); agents read events reliably and feelings poorly (so every measure is a countable event on screen or in the log, never a guessed feeling); and the problem is the game's communication, never the player's fault (so a failed measure is mended in the game, never in the bot).

## 5. Not reached

The full printed wording of HEP's 43 heuristics and PLAY's numbering; HEP's figure values; the Games User Research book (2018); Hodent's GDC talks and slides; publisher research team writing; any primary source on testers per round, severity ratings or telemetry funnels; agent-testing papers beyond arXiv 2104.06220. An unreached source is never evidence: none of these is cited above.

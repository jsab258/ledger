Built on, read 30 Nov: this folder's ONE-SHOT-REPLY-MODEL-2026-11-25 (and through it BAKEOFF-SONNET55-2026-11-16, TALK-LEVERS, IN-GAME-2026-11-02, PRICES-2026-11-24), N23-3-RECOMMENDATION-2026-11-25; DECISIONS 25 Nov 09:40 and 09:45 (advisors 380, 381); RULINGS (Speech; 1 Oct model suits the moment; 4 Oct his key capped at US$5 an evening; 12 Nov monthly re-check from 7 Dec); ledger/TalkHelper/Program.cs (the routing). Confirms the one-shot note; adds the stage-1 framing and where the routing fix sits.

# Live talk's reply model for stage 1 (n30-6, 30 Nov 2026)

For the design queue before stage 1's prompt (advisor 406). Quality first, then cost; no speed-only switch.

## The choice

| Moment | Model | Why |
|---|---|---|
| Real conversation, a newcomer's real questions included | Sonnet 5.5, thinking at its lowest | Equal to Sonnet 5 on invented details (4 against 3 of 120) and fall-backs (4 against 5 of 96) in the 16 Nov bake-off; without thinking 26 of 60 replies came back empty |
| Small talk | Haiku 4.5, as shipped | The 1 Oct ruling (the model suits the moment, never the character); Haiku 5.5 as writer gave 7-8 fall-backs in 60 against 1-2 (6 Nov) |

Both sit behind the talk program's settings, so the monthly re-check from 7 Dec can swap either without code.

## The routing fault, fixed in stage 1's build

Since 2 Nov a newcomer's real question no longer makes the moment real conversation, so it goes to the small-talk model: all 27 replies to the held real questions on 25 Nov named Haiku 4.5. The moment is chosen by `TalkMoment.Of` (ledger/Assets/Scripts/Core/TalkMoment.cs), called from ledger/TalkHelper/Program.cs. On paper it already makes a newcomer's real question conversation (`TalkRules.ConceptOf`), so the held questions reached Haiku either because ConceptOf misses them or because the game names the moment small talk, which wins. Read 30 Nov; not yet diagnosed. The fix: find which, so that a real question is conversation whatever the evidence. It is tested by the 20 held newcomer questions, all of whose replies must name Sonnet 5.5. It is part of stage 1's build, not done now: no running-week code without a broken item, and the browser build runs the same talk program (RULINGS 18-19 Nov).

## Cost per evening, within US$5

About 3 hours an evening at 15 to 60 replies an hour (estimate; no record sets the length). Every line on Sonnet 5.5 costs US$0.26 to 3.78 an evening (bench floor US$0.0057 a line; in-game ceiling about US$0.021). That fits the cap, and at the cap the game brushes off.

## Open, not blocking stage 1

- No blind reader of Sonnet 5.5's replies, and not his ear; Sonnet against Haiku never compared blind.
- Speed: on the real-question model the median sits about 0.4 to 0.6 s over the spoken 2 s bar, so by the 24 Nov ruling most real questions would be heard as written lines until voices come in the loops. Not measured again before then (advisor 381).
- Haiku 4.5 is past its earliest retirement date and still active; the 7 Dec re-check covers it.

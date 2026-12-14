## Earlier check 1, MUST points

1. **C28 §1, seed and weather clause.** Fixed. The mend now changes only the frame band.
2. **C27 §1, dark-room rule.** Fixed. It is now sourced to BLUEPRINT-01-hands.md line 949 and line 1045.
3. **D2, decided-as-settled mend.** Fixed. D2 §1 and §2 are now one question with a conditional replacement. The counts table reads D2 2/0/2 and totals 9/4/5, and the rows add up.
4. **D2, control limit.** Fixed. The text now uses FINISH-1.md item 4's own limit, "1.5 real minutes of New game", inside the question.

## Findings

1. **MUST.** lane/FIXES.md, D2 §2, the "Question for the advisor" paragraph. It calls the waking state "the hand-over at the landing on Monday night". No source is cited for this, and the stage 1 prompt goes against it:
   - Stage 1 opens with Frank walking off the ferry on Monday (heading 1).
   - S01 is set in the afternoon (C5b: "the grey day (S01's afternoon)").
   - Ron's ask comes "on the first night" (C10).

   **Fix:** quote the line in CLK-01 or the opening card that names a hand-over at night, with its file and line. Otherwise, reword it neutrally: "What clock time is Frank's waking state at New game (the ferry landing on Monday 15 October)?"

2. **NOTE.** lane/FIXES.md, D1 §1, Evidence. "BUILD-METHOD.md / EXPERIENCE-BOTS-v2's Stuck A definition carries the same exception" has no file or line. EXPERIENCE-BOTS-v2 is not in the "Sources read" list. **Fix:** give the file and line, or delete the sentence. FINISH-1.md line 67 carries the mend by itself.

3. **NOTE.** lane/FIXES.md, D2 §1, the recommendation "with 20 s as the measured time here". This reads 7.1's "(here 20 s)" as a measured time, but it may be the design's own target. As written, the advisor cannot tell whether 20 s is meant to be a pass bar. **Fix:** say plainly that 20 s is not a pass bar and is only logged, or list it as a third option in the question.

VERDICT: PARTLY. One unsourced story fact in the D2 §2 question must be removed or sourced; after that, FIXES.md can be taken in.

(Reviewed by claude-opus-5-5 through the Claude API.)

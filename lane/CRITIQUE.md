# Claude's check 2 of your done hand-off (fix round 2 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST, lane/FIXES.md, C22 item 1 (the replacement Finish for STAGE-1-PROMPT.md line 527). The mend leaves a design choice open and writes it in as if decided, and part of it cannot be measured.
   - It says the full "every core verb once by pad" sweep is "run at C34 or D3". Naming two steps is a decision. It also moves a proof between steps, which C15 treats as an advisor question.
   - It says the seven later verbs "are checked with their own steps". No source is quoted showing that those steps carry such a check.
   - It says "every core verb built at this step is reachable by pad alone". C22 Builds only N02 and L8 and no verb, so the clause is empty.
   - Fix: make the placement of the full verb sweep a question for the advisor, with one recommended step. Keep the mend only to what N02 itself plays (the seven talk acts, by pad and then typed). Drop the empty clause. Quote the source for any "checked at its own step" claim, or delete it. Reword the coverage-notes edit to match.

2. MUST, lane/FIXES.md, C23 item 2 (the recommended replacement for line 535). This is the same fault as the earlier C23 MUST, in a smaller form: facts written in with no cited source.
   - "The phone box by the landing" is unsourced. The cited lines (data/places.json 2050, 2076, 2102) give three boxes, and the diff quotes nothing placing one at the landing.
   - "The office phone" is offered as the caller's phone, but 960 418 is the office's own number, so Frank would be ringing the office from the office.
   - Fix: name the phone box by its places.json id and cite its location line, or write "a telephone box (which one is the advisor's question)". Delete the office-phone option unless data/places.json holds a separate phone there.

3. NOTE, lane/FIXES.md, C23 item 1 Problem. It says "six wrinkle kinds for the other 79 rides". The counts it quotes in the same item (talker, hurry, face, parcel, wait, runner, tail) are seven kinds, and the data rules say seven. Fix: write "seven".

4. NOTE, lane/FIXES.md, C16 Mend 1. It renames the step id `cut` to `back` and changes its verb. The item does not say whether anything else (states, leads, lines, oracles) refers to the id `cut`. Fix: add "search the tree for references to step id `cut`; none found" or list them.

5. NOTE, lane/FIXES.md, C18 item 1. The replacement Finish ties the debtors' ties only to the shape of the data ("tie rows carry kinds, strength and compat"). It still does not say what S03 shows about them. This is acceptable now that the earlier MUST is addressed, but a one-clause statement of what S03 reads from the debtors' ties would let an oracle measure it.

6. NOTE, HANDOFF.md. It says lane/TASKS.md and lane/HANDOFF.md are "committed in this fix round". DIFF.md shows only lane/FIXES.md, so the diff does not back the claim. It also says it addressed "lane/CRITIQUE.md", but the check file is EARLIER-CHECK-1.md. Fix: state which file the check was, and say how the commit of the other two files can be seen.

Earlier-check MUSTs:
- The C18 point is now fixed. A ties clause tied to S03's debtors' ties is kept, only step-in and pull-apart moves to C25, and the gathering is quoted from S03 and 2.5.3.
- The C23 clock clause is removed and left in the question. The new fault in item 2 above is separate.

The counts table adds up: 15 problems = 9 mends + 6 questions, and 12 distinct edits.

VERDICT: PARTLY: the file covers all ten steps and the counts hold, but the C22 mend and the C23 recommended Finish still write unresolved or unsourced choices in as decided, and a fix round can mend both before the advisor sees them.

(Reviewed by claude-sonnet-5-5 through the Claude API.)


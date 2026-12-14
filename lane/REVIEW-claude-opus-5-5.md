1. MUST, lane/FIXES.md, C18 item 1, the replacement Finish for STAGE-1-PROMPT.md line 495. The new clause states data facts that the item's own evidence denies, and it rests on a source it never quotes.
   - It says S03 "reads the five debtors' rows in data/ties.json ... each carrying kind, sub, strength and compat".
   - The Problem and the evidence say data/ties.json rows hold only [a, b, strength, meetings], with no kind, sub or compat field.
   - The only G08 text quoted (line 98, "Stage 1 (S03 debtors' ties, S08 friends join a fight)") says nothing about kinds, sub or compat. So "G08's build shape (lines 98 to 101)" is not shown to ask for them.
   - "M5-15 line 287: rows by kind and by hiring, not forming" appears only in the Why line, with no quote in the evidence. The claim "not formed in play" therefore has no shown source.
   - "The five debtors' rows" is unclear: TASKS.md counts 23 rows for Darren alone.
   - Fix: quote G08 lines 98 to 101 and M5-15 line 287 in the evidence. If they do require kind, sub and compat, word the clause as the builder adding those fields to the named debtor rows, and name the rows by their a and b ids. If they do not, drop the field list and put the data shape to the advisor as a question.

2. NOTE, lane/FIXES.md, C16 Mend 1. The item's own search finds step id `cut` in production/lane/blueprint/data/tools/wave2/jobs_src.py line 17 and in the blueprint copy of the job. The mend edits only data/jobs/envelope_landing.json, so a regeneration would bring back the £20 cut. Renaming the id from `cut` to `back` is also not needed to fix the pay. Fix: keep the id `cut`, or add the same edit to jobs_src.py and the blueprint copy.

3. NOTE, lane/FIXES.md, C22 item 1 mend. The mend says "N02 whole: its six steps and seven acts once by pad alone". C22 item 3 then says N02 step 5 cannot be played at C22 without 3.4.2. Fix: add "(step 5 subject to the C22 item 3 question)" so the two items do not contradict.

4. NOTE, lane/FIXES.md, C24 item 2 question. It names "Darren and Rinaldi's finding" from N03 line 79, but the quoted N03 text says "asks Darren and then the caff". Fix: write "Darren and then the caff", or quote the source that names Rinaldi.

Earlier-check MUSTs:
- EARLIER-CHECK-2 item 1 (C22 mend) is fixed:
  - The Finish is narrowed to N02's seven talk acts.
  - The empty clause and the unsourced "own steps" claim are gone.
  - The sweep's step is now an advisor question recommending C34.
  - The coverage-notes edit is reworded to match.
- EARLIER-CHECK-2 item 2 (C23 phone) is fixed:
  - The box is named phone_landing, with its places.json lines.
  - The box is made conditional on the advisor.
  - The office-phone option is deleted.
- EARLIER-CHECK-1's two MUSTs remain fixed.

The counts table adds up: 16 problems = 9 mends + 7 questions, and the distinct edits total 12.

VERDICT: PARTLY: one MUST remains, the C18 clause stating tie-row fields that data/ties.json does not hold, from a source not quoted, and a short fix round can mend it before the file goes to the advisor.

(Reviewed by claude-opus-5-5 through the Claude API.)

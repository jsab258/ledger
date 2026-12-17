1. **MUST** (done line, exhaustiveness). lane/SPECIAL-CASES.md, "Files not swept", and HANDOFF.md, "Not swept".
   - BLUEPRINT-11-conflicts-and-gaps.md was skipped. The brief says to read every production/lane/blueprint/BLUEPRINT-*.md.
   - A conflicts and gaps register is the likeliest place for patched one-off fixes, and the hand-off itself names reading it as the next pass while marking the job done.
   - Fix: read BLUEPRINT-11 in full. Add any special cases it holds, or add one line saying none were found. Update the read counts and the "Files not swept" line.

2. **MUST** (honesty). HANDOFF.md says "every How it works entry, follow-up and system pass of BLUEPRINT-01 to 10 and 12" was read. SPECIAL-CASES.md lists BLUEPRINT-02's counts as read. TASKS.md item 2, however, says BLUEPRINT-02 was read "in digest form".
   - BLUEPRINT-02 is the file that holds 16 of the 20 findings and most of the quotes.
   - Fix: read BLUEPRINT-02 from its own text and check every quote in F01 to F04 and F06 to F19 against it word for word. If that is not done, say plainly in both files that a digest was read.

3. **MUST** (correctness, quotes not taken from the source). The same G16 wound rule is "quoted" two different ways:
   - F09: "anyone who treats a wound... weighs a report by 2.5.2's report term with his law dial, his regard for the patient and the wound's seriousness".
   - F20: "Anyone who treats a wound... reports it by law dial and regard".
   - At least one is not verbatim, and F20 also applies a wound-treater rule to a customs officer's reporting.
   - Fix: quote G16 exactly as BLUEPRINT-12 has it in both places. In F20, cite the general report line (2.4.1 and 2.5.2's report term) and G16's duty-of-silence line rather than the wound line.

4. **MUST** (brief limit and honesty). Two "where" quotes break the 30-word limit:
   - F17's quote runs to about 49 words.
   - F12's first quote ("Keith Garbutt, the Fixer, ... offered once a game") is 31 words.
   - HANDOFF.md and TASKS.md item 9 claim "no quote over 30 words".
   - Fix: cut each to 30 words or fewer, moving the rest into the "why" line as paraphrase. Correct the check claim.

5. **MUST** (correctness). WI-P15 appears in two places that contradict each other:
   - It is finding F14 (Ron fetches Frank after a third beating).
   - It is also in the second list as rightly specific ("1.6.12 torch, 1.6.13 lifts, 1.6.14 damage and marks, WI-P15: general acts").
   - Fix: remove WI-P15 from that second-list line, or name which part of WI-P15 is general and point to F14 for the rest.

6. **NOTE** (exhaustiveness). There are 20 findings against the brief's "expect dozens". None come from BLUEPRINT-03, 05 to 10 or 12, and whole ranges are waved through in one line each (3.1.6, 3.2.1 to 3.2.8, 3.5.1 to 3.5.8, 1.7.4). Some second-list items have the same shape as findings already made:
   - 2.6.1 "Mickey's door tried each cycle" matches F19's hard-coded Mickey's.
   - "Alison counts whether or not he courts her".
   - Ron's companion default "until the turn".
   - Fix: on the re-read, give each of these its own line. Either make it a finding or give a reason specific to it.

7. **NOTE** (lane/SPECIAL-CASES.md F01 and F06; special-cases.csv rows 1 and 6). F01's "why" already covers the 2.6.8 follow-up taking Ellis's yes outside the ask rule, which is the whole of F06.
   - Fix: trim F01 to the two named officers and the "crime he saw" rule, leaving Ellis's exception to F06 alone.

8. **NOTE** (special-cases.csv, kind column). F03, F04 and F16 each say the one ask rule (1.7.2) already governs offers, but the CSV marks them "missing general law".
   - By the brief's own test (the law exists, so the special rule is redundant or conflicts), these should be "conflicts".
   - Fix: re-mark them, and check every row's kind against whether its "general law" paragraph quotes or drafts.

9. **NOTE** (plain words). The findings use "temper_sim", "police.json", "people data", "role data" and "dials" without saying what they are, but the brief asks for plain words for a non-programmer.
   - Fix: replace each with a plain phrase, for example "the temper test runs", "the police list in the game's data" or "a person's traits".

10. **NOTE** (project rule). The second-list line "4.4-4.11 ... pubs and the closed school" names pubs, which brushes the no-alcohol rule.
    - Fix: call them "closed public houses as buildings" or leave the word out.

VERDICT: PARTLY. The build should not take the work in until BLUEPRINT-11 is swept, BLUEPRINT-02's quotes are checked against its full text, and the quote and second-list errors are mended.

(Reviewed by claude-opus-5-5 through the Claude API.)

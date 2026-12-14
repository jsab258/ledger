1. MUST, lane/FIXES.md, B9 item 4, the Finish mend. It introduces "at black_level 24" as part of "C5-O4's bar". The Evidence quotes only the 0.9 near-black share, the 160 by 90 decode and the 30-of-300 sampling. No line gives 24, and no file or line is named for it. An oracle built from this text would test against a threshold with no source. Fix: quote the exact line in c5lib.mjs or the C5 README that sets the black level, and add it to the Evidence. If no such line exists, cut "at black_level 24" and write only the share and the decode size.

2. NOTE, lane/FIXES.md, B5 item 1 against B7 item 2's "Why". B5 says results.json was remade on 8 December (SIM/README.md). B7 item 2's "Why" says "revision 1 was made 25 November". Both cannot be the date of the same file. Fix: reconcile them against SIM/README.md, or cut the date from B7 item 2.

3. NOTE, lane/FIXES.md, B8 items 1, 2, 3 and 5 and B8b items 3 and 4. Each item's plain "Mend" block (the B8 Finish additions, the CS-45 hand-over line, the "or is marked no cover" wording) assumes the recommended answer. The alternatives named in the same item contradict some of them: item 3's no-row option drops "heard by mix()", and item 3 of B8b's no-no-cover option removes "or is marked no cover". The merged section at the end marks these clauses correctly. Fix: head each such Mend "if the recommended option is taken", so a reader who applies the item alone does not decide the question.

4. NOTE, lane/FIXES.md, the opening paragraph. "from a read of stage-1-build's tree at commit fcf703bac, from stage-1-build" repeats itself. Fix: cut the second "from stage-1-build".

VERDICT: PARTLY: one unsourced number in B9's black-frame mend needs a quoted source or a cut, and then the advisor can take the file in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

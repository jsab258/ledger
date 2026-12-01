# Review of item 10d's evidence (fresh reviewer, 1 Dec 2026)

Verdict: FAIL, on four small must-fixes. Numbers hold, the mystery works, canon is intact, RDR2 comes first; fix the four and it passes.

## Must-fixes

1. paper/scenes/13-write-it-again.md and paper/frank-written/scenes/13-write-it-again.md, line 4: "a tip has reached DS Ellis, by a leak the player watched this week". This is the old provisional rule, left in the turn's own scene against S35's settled tip line. Fix in both: "the Monday leak has happened (S35's tip line) and the warrant was sworn on the Wednesday on Kevin's word, whether or not the player saw a leak".

2. fix-2026-12/summary/S-LEDGER-2026-12-fix.md: "It's the hill, Mrs Dunn" is a character's name, which disguise rule 1 forbids, yet STORY-FIX section 1 says the summary follows "the 21 Nov format and disguise rules". The readers have read it, so leave the summary. Add to STORY-FIX section 1: "one slip: a surname in Kevin's joke, against disguise rule 1; no reader recognised the page, so the mark stands".

3. STORY-FIX-2026-12.md, shortfall 4: "(all three, in their words)" is wrong. Each was named by one reader. Fix: "the rival holding the day book (reader 7), the fist fight on the quay's edge (reader 9) and the first night's line coming back at the search (reader 8)".

4. FIX-ROUND-2026-12.md. Shortfall 4 says "Judge 1 named one contradiction ... Judge 2 named two stale lines". J5 named all three. J6 named different seams: the humiliation-regard gap (BQ07), the stale route names in RULINGS, and the docks' closure left unstated (BQ36). Section 2 says "one judge's own note of 'about 1 hour 40 minutes' is wrong", but J5's note says "about two and a half hours". Fix: "both judges' notes give times (two and a half hours; 1 hour 40) far above the clock's ten and eleven minutes".

## Should-fixes

1. Scene 13 (both): Ellis reads "Car one put no miles on" from "the drivers' sheets clipped inside the back cover", so the player watches her work it out at the counter. Only the radio log is plainly what a source told her. Let her say it first: "I'm told no car moved for it. (She turns to the drivers' sheets.) And none did. Your radio log sent nobody, and I've not seen your radio log."
2. Scene 13, Kevin sacked at D01: S35 keeps the Monday stop, but the forty-two-miles line no longer points at car one's driver. It needs a variant line or a known-gap entry.
3. STORY-FIX 2(a), "Planted from week one": the plant is in frank-written scene 09 only, not paper/scenes/09. Add it there, or name frank-written as the scene of record.
4. STORY-FIX 2(c), "He asks nobody for anything before week six": frank-written scene 14 (week five) has "If I found another way. Would you walk?" Call it an offer in the notes, or reword it.
5. Scene 17a's burst main is an event caused by nobody. RULINGS (25-30 Nov) allows "no town-wide events but canon's". Record it in DECISIONS.md as a local event with its effects.
6. STORY-FIX shortfall 1, "the reader brief unchanged": E and F were added and "(write no file)" dropped. Say "unchanged for A to D".
7. Small facts: frank-written 15 is 2,748 words, not 2,739. In 10b, Danny's "I were nineteen" in his first year does not fit 27 after nine years (18).

## What I checked

- Tally: tally.py rerun matches TALLY.txt exactly, and LABELS.txt maps correctly. Ranks 2nd, 2nd, 4th; LEDGER 8.6, 8.0, 8.0 (mean 8.2) against RDR2 9.0 from all three; all NO; the next best per reader; fit 0.91, 0.78, 0.85, pooled 0.89. The "before" aspect values match rescore-2026-12/means.txt, the "after" values and best shipped games match TALLY, and the six aspects LEDGER leads are right. Quotes verbatim; recognition 90 to 98%. Sections A to D match BRIEF-NINE.md.
- Summary: eight headings in order, 2,055 words, present tense, no em dashes, lists or bold, two side stories. "Written in all twenty-three key scenes" is true: 23 frank-written files, the 18 new ones 02 to 09, 11 to 13, 16 and 18 to 23. No other overstatement.
- Blind 40, recomputed from J5 and J6: 34 well and 6 partly against 37 and 3, agreeing on 35, every premise holding. Strict 3 of 40 (BQ11, BQ31, BQ37, all J5 "rule now"), 7.5%; lenient 0% by recount.py's rule. Overlap reproduces (11 above 0.5; BQ18 0.66). Re-judge: 132, 7 and 1, then 133, 7 and 0; final 53, 75, 6, 3, 3. The WI-P05 and WI-P12 rewording and the three new rules are in BLUEPRINT-01, 02 and 12 (commit bf49c0b9).
- Mystery: S33, S35, S36, S40 to S44, S47, S52, CAST Kevin, frame section 5, HEADERS, scenes 09, 12, 13, 15 and 19 in both versions, and Kevin's stage 1 lines. Dates agree: first night Monday 15 Oct, warrant Wednesday 14 Nov, search Friday 16 Nov, Remembrance Sunday 11 Nov. The puzzle is fair: the Wednesday rules out Danny, Iveson is outside the firm, and the miles lie points only to car one's driver. Kevin's stage 1 lines fit unchanged.
- Canon and rulings: the fire's truth off stage; nobody asks Frank's past; no alcohol, gambling or children in LEDGER's new text; Sheila names him only on trust (16a); Ron's bond follows canon. No GTA VI story, em dashes or italics in either evidence file.

## Re-check (1 Dec 2026)

I checked the working copy's changes to both scene 13 versions, 10b, STORY-FIX, FIX-ROUND and DECISIONS.md. All four must-fixes are applied as asked. Should-fixes 1 to 7 are taken: Ellis's "I'm told no car moved" and "I've not seen your radio log" now come before the sheets, the Kevin-sacked variant is added, there are known-gap lines for 09 and 14, the DECISIONS entry calls the burst main local and caused by nobody, the brief is "unchanged for its sections A to D", and the 2,748 and "eighteen" corrections are in. Two small points left, neither blocking. In STORY-FIX section 1, the parenthesis that opens at "(fix-2026-12/summary/" no longer closes. Scene 13's new wake line names Kevin's word only, so the Kevin-dead-or-held path (the constable's tip, S35) could take a one-line variant.

Final verdict: PASS.

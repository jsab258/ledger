# D14 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

Review of D14-R19-floor-and-way-back.md (worktree /Users/jafar.sabadia/ledger-review/.wt-s2), read only.

These citations match their sources: the R19 text (RULES-R01-R23 line 113), RANKING lines 82, 118 and 124, rulings_to_revisit_open, NEW-STORIES line 129, the STAGES.csv rows, RULINGS lines 113 and 116, law 6, B.3 rules 4, 5 and 7, 2.7.5's name clause (BLUEPRINT-02 line 860), RT-16's ladder, 1.2.4, 2.6.7 (line 541), 6.2 (e) (BLUEPRINT-06 line 153), the FAILURE-AND-FRUSTRATION lines, the custody figures, BLUEPRINT-11 lines 478 and 586, and readiness line 122.

1. MUST-FIX. Heading: How it works, rule 5. Source: BLUEPRINT-02 WI-P04 "How it works", which says appointments inside a hold are missed and settle by the clock, so rule 5 contradicts a decided part. The first half of rule 5 is not new either: WI-P03's justice follow-up (BLUEPRINT-02, about line 510) already lets one person be told under PACE s.56. With 2b.12 rule 5 (BLUEPRINT-06 line 112), carrying word only puts two existing rules together. Fix: say that rule 5 amends WI-P04's appointment line, credit WI-P03, and narrow "one new piece" to the carrying of word.

2. MUST-FIX. Heading: How it works, rule 4, LOSS-04. The floor says "the tin untouched by an arrest", but 2.6.9 (BLUEPRINT-02 lines 577 to 580, the PACE s.18 line) allows a search of the premises the arrested man occupies. FF-02 (FAILURE-AND-FRUSTRATION line 87) also says the tin can be lost to an office search. The cost column also leaves out a charge joining Ellis's case (2.6.9, line 579). Fix: change the floor and add the charge to the cost.

3. MUST-FIX. Heading: rule 4, LOSS-08. RT2-13 (BLUEPRINT-01 line 696) also takes the envelope, a weapon or goods, and a taken envelope becomes a debt to the landing men, said by Ron. The row leaves all of this out. Its way back for the tin ("find who holds it") goes against RT-17 (BLUEPRINT-02, RT-17 "How it works"), where a stolen tin is "then gone, said in words". Fix: add those items to the cost, and either follow RT-17 or list the tin's way back as a change to RT-17.

4. MUST-FIX. Heading: Story choices, choice 1. The eighteen pounds is settled, not unconfirmed. His decision 39 of 2 December (BLUEPRINT-12 line 534; BLUEPRINT-11 C-558, line 446) sets the rent at £45 a week, with the tin holding £27, so £18 is the shortfall. Fix: cite the decision and drop the request for the story lane to check.

5. MUST-FIX. Heading: rule 4, LOSS-06. "Said by Dawn Pybus" and the floor's reading of "never the keys" settle choice 1 inside the table. Fix: mark those cells as pending choice 1, or give both readings.

6. MUST-FIX. Heading: Data. obligations.json has no lease row; its line 79 says the rent is "not yet moved here". The rent sits in timetables.json (line 25 and the "rent" row at line 868), which still says £18 and Leonard Askew. tune.json has no key for RT-17's week line; the £20 appears only in RT-17's own text. Fix: read the rent from timetables.json, list the lease row, the £45 update and a tune.json key for the week line as owed, and mark the £20 as RT-17's first value.

7. MUST-FIX. Heading: rule 4, LOSS-02. BLUEPRINT-12 line 201 is the hiding-places rule, not a rule on the lead for a taken thing, and no such rule was found in BLUEPRINT-12. Fix: cite the right source, or mark the lead "unconfirmed".

8. MUST-FIX. Heading: Standard (last line) and rule 3. FF-08's pass (FAILURE-AND-FRUSTRATION line 93) is two jobs offered, one person outside the police who still deals with Frank, the Friday rent payable from the book, and two brakes. The draft describes it as "every way back is still open". The check "each row's way-back act is offered at least once" in the week fails by design for LOSS-06 (the tenant leaving) and LOSS-07 (days that end on their own). Fix: restate FF-08 correctly, and test only the way-back acts that are open within the week, or give each row its own clock.

9. SHOULD. Heading: Standard (custody line). N11 (NEW-STORIES line 230) has no named appointments. Fix: say "N11's save with two appointments added by script".

10. SHOULD. Headings: The part (recommendation on R19) and For him. R19 sits in rulings_to_revisit_open (BLUEPRINT-STATUS.json line 424), yet For him says "None" while the draft asks "he or the advisor" to accept the merge. Fix: say who decides, and if it is his call, put the merge under For him.

11. SHOULD. Heading: From S2's research. The 22-hour figure comes from a later study of 1993 to 94 (CUSTODY-DURATIONS-1990.md line 61). The same file (line 62) leaves police.json's 6 hours for an assault as a value for the advisor to choose, and LOSS-04 depends on it. Fix: note both, and list the assault value as an open item.

12. SHOULD. Heading: rule 4, LOSS-01 floor. RT2-06 (BLUEPRINT-02, RT2-06 "How it works") states the floor as somewhere to trade, a telephone and a car. "The rank outside Mickey's" is not its wording. Fix: use RT2-06's three terms and cite 2.17.4 for somewhere to trade.

13. SHOULD. Style. "Word for word in meaning" (The part) is unclear. Fix: "says the same as". No em dashes, italics or bold labels were found.

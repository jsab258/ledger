# J08c: pre-check of C13 to C24

What I read: each step's block in STAGE-1-PROMPT.md section 5, its rows in COVERAGE-1.csv, the blueprint parts it names (read directly from the blueprint files; tools/lane/build/part.py is not in this worktree), the data files it reads, build/CODEBASE-MAP.md and src/, the earlier steps' blocks, the story definitions in ONE-SHOT-PROMPT.md and NEW-STORIES.md, the story lane's spine cards, the experience bot file and FINISH-1.md. The full list is in lane/PRECHECK.csv, 46 rows, one problem each. No plan or data file was changed.

Where a row says "built at", it is COVERAGE-1.csv's built_in_step, which the prompt makes the build's order. Where a row quotes a story, it is the story text the verifier will read for its Must happen lines.

## The ten most likely to cost a session

1. **C20, the wash figures.** S06 says "£10 plus 80% of the fares really driven"; 2.7.3's newer economy pass says 10% of the drivers' fares and 25% of Frank's own, and CONTRADICTIONS X-2 says 40% of drivers' fares and 80% of Frank's own. Three figures, one story. Fix S06 before C20.
2. **C16 and C20, the cut in the tin.** 3.5.1 and ONE-SHOT S05 still say "the cut comes back and goes in the tin"; 2.9.1's 4b strikes that line ("Act I's runs pay Frank nothing"), and the lane card S03 ends with "an empty envelope returned". S05's oracle will look for money the economy forbids, and N01's first count is built on the same money. This is a story and economy decision.
3. **C22, every core verb by pad.** The Finish asks for all core verbs, but ring is built at C23, break, throw and helpup at C25, search at C27, and lock and force at C33. C22 cannot pass its own finish.
4. **C24, hooks and source-guessing.** G05 says "Stage 2 (townspeople)" and R04 says "Changes stage(s): 2, 3", yet C24 builds both at stage 1 for N03's cunning route. Either the rules or the route must move.
5. **C21 and C3, the tenth talk act.** C3's Finish says "all ten talk acts on the menu", but C3 builds nine talk verbs; insult is built at C21, 17 steps later. C3's verifier will look for an act that does not exist.
6. **C13 and C19, the record and search rules.** 2.6.2 keeps by R11's table (built C27), G16's pocketbook is a record under R05 (built C27), and the sight and memory parts cite R03 (built C26). Three rules are used many steps before their build step.
7. **C19, the sight slots.** 2.2.1's own stage line names "S05's constable", but COVERAGE-1.csv builds 2.2.1 at C19, after C13 and C16. The constable and the watchers need the seven slots before the part exists.
8. **C20, the first count's money.** N01's take, push and hold branches move money from the tin, but 2.9.1's 4b says Act I runs pay nothing and the first unexplained tin money is week 2. At Tuesday's first count the tin is empty.
9. **C16 and C17, Unreal places in browser steps.** C16 builds 4.3.4 Homes and C17 builds 4.3.5 Iveson's yard, both marked "Status: outside" and judged in Unreal, and neither story enters them. They are work with no test.
10. **C15, the clumsy bot.** C15's Finish ends "by the clumsy bot, then keys"; FINISH-1 and EXPERIENCE-BOTS both say the experience bots are PC work. The cloud verifier has no clumsy bot.

Next five: C16's landing at 20:06 against the 22:00 window (tune.json's open point, "His decision"); C18's S03 needs the belief line built at C19; C22's N02 needs the parcel wrinkle built at C23; C14 and C16's chase "within 90 real seconds" against the parts' "no timer"; C19's 2.4.1 stages the passing values as stage 2 while C19's finish needs them.

## Per step

**C13 The constable: small fixes.** The search and pocketbook rules are built later (R11 and R05 at C27), and the manners verb points at 1.4.7, built at C18. The Finish's "weighs the claim" has no named story case: N05 branch 1 only stands and is searched. Fix the order of R11 and R05, and name the claim case or move G03 to C22.

**C14 Chase and search: small fixes.** The Finish's "control back within 2 real minutes" is 7.9, built at C15; verb:flee and verb:yield rest on 1.3.9, built at C25. S05's "within 90 real seconds" contradicts 1.5.1's "no timer", so the chase test must adopt the part's 7 s or 70 m rule.

**C15 Fail forward: needs a design decision.** The clumsy bot is PC work, and the Finish's "each failure" covers six N05 branches while three are built at C20, C25 and C34. R19's table of what losing costs is still a DESIGN GAP. 7.18 is ten experience measures pushed into a 1.5 h step; its row belongs at D3 or should be marked read-only.

**C16 The yard, the lanes and the landing: needs a design decision.** The biggest item is the cut: 3.5.1 and S05 say it comes back, the economy and the lane card say the envelope is empty. The landing's after-ten window also cannot be reached at the staged first-hour timing (tune.json, "His decision"). Then the small fixes: 4.3.4 Homes is an Unreal part with no S05 use, GV5 has no part block or 4.1.5 in Reads, SM-08's seed share tests a deterministic beat, and 7.17 owns a whole-stage route set while the Finish is S05 only.

**C17 The debt book: small fixes.** 4.3.5 Iveson's yard is an Unreal part with no C17 story. The Finish needs a prices data home that does not exist (no data file, no schema). The step is 2.1 share with 13 ids in 1.2 to 1.8 hours, so the price data or the yard should move.

**C18 Fronting up: small fixes.** S03's "rent of £18" needs to be "eighteen of it still short" against Decision 39's £45 rule. S03's low belief line needs 6.1.3, built at C19. GV1 has no part block or home file, and the Finish's "who steps in" has no S03 case.

**C19 It comes back: needs a design decision.** 2.4.1 stages the passing values as stage 2, but C19's Finish needs them; 2.3.2 has no coverage row at all; R03 is built at C26. 2.2.1 is built here but its stage line names S05's constable, so the order is inverted. At 14 ids and 0.9 to 1.4 hours, it is also the clearest "too big" step in the span.

**C20 The count and the wash: needs a design decision.** The wash figures and the first count's dirty money are the two decisions above. N01's push cost and never-comes formula are still a DESIGN GAP. The Finish's "four branches" leaves out the envelope-lost branch and the second count, and SM-04's first 30 minutes cannot be measured from a Tuesday save.

**C21 Every act on suggested lines: small fixes.** The step is the tenth talk act, but C3's Finish already demands all ten at C3. Its own Finish is a global guarantee ("every remaining act", "no outcome needs a typed line") built on one verb and on N02's undesigned pad picker. Narrow both finishes.

**C22 Every act by pad and typed: needs a design decision.** The Finish asks for every core verb, but seven are built after C22. N02's step 5 needs the parcel wrinkle built at C23. The pad's sum, named third person and false claim are still a DESIGN GAP, so the builder has no picker to build.

**C23 The day shift: small fixes.** RT2-19 puts the desk box and machine at stage 2, while the Finish needs "ringing the office" at stage 1; say the light version is the desk phone answered by whoever is there. The Finish names the runner, the horn and ringing the office but not the wait, the hurry or the face; say all seven wrinkles.

**C24 Lee's £15 three ways: needs a design decision.** G05 and R04 are staged at 2 and 3 but built here at 1. The Finish says "each route" while only talk and cunning are proved here (force is at C26). N03's cunning fact is still unwritten story content; Lee's card has a "fire" fact, but N03 names neither the fact nor its line.

## What I did not check

The code itself was read through build/CODEBASE-MAP.md and the sparse src/ tree, not line by line; a part that already exists in the prototype may make a "built later" row cheaper than it looks. The plan's tools (part.py, the oracles) are not in this worktree, so I read the blueprint files directly. No web fetch, no model call, no sub-agent.

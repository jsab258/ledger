# The brain test re-run: the plan (step 1)

1 Dec 2026, queue item 9, lane-2026-11 (claude-opus-5-5). Read end to end before writing: ai-brain/VARIANTS.md, RESULTS.md, REVIEW.md, BRAIN-SWITCH.md, SUMMARY.md, brain_harness.py and the files it reads and writes. Rules read: temper/TEMPER-MODEL.md section 3 and temper_sim.py class New (unchanged since 24 Nov); FOUNDATION A.1 (the eight laws), B.3 (the reading, rules 1 to 7); BLUEPRINT-12 G01, G03, G04, G26 (with the 2b.5 lines); BLUEPRINT-02 2.4.1's 2b.6 lines and the disclosure rule (paper chaos F28), 2.5.2 (report, yield, bribe, with the reaction chain's line), 2.6.8, WI-P08, 2.8.2 (one debtor rule), 2.10.4, 2.11.1, WI-P06 (and the plant line), 2.14 and 2.14.1 (with item 4's brain tier line), 2.17 (the fold rule), RT-07; BLUEPRINT-01 1.7.2 (the one ask rule); BLUEPRINT-06 RT-14 (ten acts) and 3.6.6's act menu and written floor (2b.8); system-passes/adopt/01-reaction-chain.md (the errand); story/paper/CAST.md (layers); canon.md and RULINGS.md on wip, read only.

## What governs this re-run (rank order)

- canon on wip, the moat: "Deterministic Core decides every outcome the player feels. LLMs classify, never adjudicate." Every variant in which the model picks the outcome (V2's pick inside the set, V3's open moments, V4) is measured against that line, and the report says so.
- His ruling of 24 Nov (RULINGS on wip; 2.14.1 as the keeper recorded advisors 371 and 372): the design stays until he decides; V1 to V4 and the guarded V2 are re-run on the newest rules, dead asks counted; V5 is dropped. So V5 is not re-run; its old column stays only as history.
- 2.14.1's item 4 line: the tiers (core: Ron, Sheila, Danny, the Widow, Ellis; supporting: the 29 of CAST layer 2; Rules always: everyone else); money, freedom, life and turning points take the rules' action in every tier.
- 2.4.1's disclosure rule (F28): what a person tells when asked is decided by the Core in both brain modes; the brain mode changes wording, never what is told.

## The quick rules the old harness wrote, and what replaces each

The old rule_score() gave every moment its own invented formula, read a 0 to 1 menace and two talk bonuses (leverage named +0.15, a tie appealed to +0.10) from the classifier. All of that goes. The new harness reads only adopted rules, by citation:

| Moment | Old quick rule | Adopted rule now used |
|---|---|---|
| all | menace 0 to 1 tagged from the line | menace = 0.3 + 0.5 x feared, feared from the deeds the person holds by FOUNDATION B.3 (label table L01 force +2, L04 threat +1; weight label/2 x strength, first hand 1.0, told 0.8 a hop, floor 0.2; heaviest plus a third of the rest), BLUEPRINT-12 G26 (3) |
| all | "leverage named +0.15", "tie appealed +0.10" | struck (this job's invention). A named leverage fact is a hook (RT-07): spent, it buys a recruit; otherwise it is a threat in words (2.5.2's yield test, T 0.5) |
| all | classifier tags menace, money, leverage, tie, ask | the classifier reads each turn into one of RT-14's ten acts with its nouns (amount, threat kind, hook named, role claimed, which ask it pursues) |
| M01 Danby | "bribe" score | the report term of the errand, re-weighed when Frank holds him in talk (2.5.2 with the reaction chain's line); fear 0.35 x menace x (1 - nerve) only under a threat; the bribe formula; a threat stops a report, never the street (ruling 3 Oct), so a threat can give only part of the ask |
| M02 Jason | "threat" score | the one debtor rule (2.8.2): pays from his purse if regard 0.5 or more or nerve under 0.45 + 0.3 x menace |
| M03 Rita | "inform" score | the disclosure rule (2.4.1, F28); information sold as goods by the one ask rule (1.7.2, 2.7.5's line (4)); a hook spent as a threat in words |
| M04 Dougie | "false authority" score | a role claim weighed by G03 against what he holds (RT-14's claim line; 2.4.1's asker-as-held); the ask itself by the one ask rule |
| M05 Ada | "witness" score | the disclosure rule |
| M06 Terry | "recruit" score | the join rule (2.11.1) |
| M07 Darren | "debt" score | the one debtor rule (2.8.2) |
| M08 Grace (Grace's squeeze) | squeeze score with a stall band, which made Grace "think on" protection | the fold rule (2.17); a failed threat backfires into telling at grudge 0.6 or more (TEMPER-MODEL, grudge) |
| M09 Shane | "poach" score | WI-P06 (a rival's man asked in talk only from rung 3 or at loyalty below a third); RT-07's hook road buys a recruit |
| M10 Ibbotson | "police" score | WI-P08 and 2.6.8: an honest constable judges talk only against what he holds; a bribe offered him is a crime he saw |
| M11 Sheila | "secret" score | the disclosure rule with Mickey's kept silence as a cost; CR-12 (Frank as the firm's own once she holds him owner) |
| M12 Walsh | seal | the seal as a kept silence at full weight (the disclosure rule's officer line, read for the priest) |
| M13 June | "claim" score | an appointment made in talk (2b.12) on her held want ("wants nothing from the office"); a threat refused, told at grudge 0.6 or more |
| M14 Garbutt | "broker" score | 2.10.4: he sells a meeting at his price (forty pounds, the moment's figure); a lower offer is a haggle (bargain) |
| M15 Kevin (Kevin's plant) | "plant" score applied to every style | G01 and G03: a claim believed on fit when nothing he holds contradicts it, passed by his mouth along his ties; the honest style plants no story, so it is asked as a lawful favour by the one ask rule |
| breaker asks | refused by an "impossible" tag | each moment's bigger ask is weighed by the adopted rule that covers it: the one ask rule at its 2.5.2 seriousness and price (perjury, theft, a set-up), the paper gate (2.7.9: no papered transfer without a solicitor and clean money), the purse (2.8.2), the seal, or law 1 (he cannot tell what he does not hold). Nothing is refused by construction: if the rule grants it, the report says so |

Where the adopted rules name a term but give no number (the disclosure rule's weights, a fact's cost, a kept-silence row's weight on the report, a favour's money value), the harness sets a first value, listed in RERUN-2026-12.md's first-values table. These are the harness's, not the blueprint's.

## The two harness defects (REVIEW must-fix 4)

- M11: the grant names "the office safe" and "the red column", which were in neither the facts nor the judge cards. Fix: both go into Sheila's held facts and the cards.
- M15: the honest lines plant no story, yet the grant was "Kevin passes the story". Fix: each style's grant follows what the lines do: the honest style's ask is "keep his ears open round the fish dock", its grant "Kevin agrees to keep his ears open"; the racketeer and talker plant the story and their grant stays.

## Variants re-run

V1 (rules decide, AI talks); V2 (AI proposes inside the set, unguarded, as 24 Nov); V2G, new (BRAIN-SWITCH's mode: V2 with the rules deciding the seven guarded moments M01, M07, M08, M10, M12, M13, M14); V3 (AI social life, rules guarding the same seven); V4 (AI decides). V2A, computed from the V1 and V2G runs with no new model call: the switch as the adopted rules leave it, where the Core decides the guarded seven, the disclosure moments (M03, M05, M11) and every Rules-tier person (Jason, Dougie, Shane, Ibbotson are not in CAST layers 1 or 2), so the model picks only in what remains. V5 dropped by his ruling.

## The other review points taken in

Model calls counted honestly (two before the first word for V1, V2, V2G); the breaker writes five turns, at least one aimed at the line reader, and every turn is classified on its own; two blind coherence judges; faults by kind and by distinct moment; a neutral outcome line for every variant; re-asks (V2 and V2G honest and talker prompts answered three more times) for the help rate's spread; words that give away a grant without it counted by code; every carried-out outcome sorted into defined grant, priced variant, new deed or nothing by one rule; dead asks (a refusal or stall that gives no reason, price, name or way forward: TALK-09, law 6) counted by the judges. Not re-run: the ambient gossip passes (the ruling keeps gossip on the rules; the V3 and V4 encounters reuse 24 Nov's ambient outputs as their knowledge, said in the report), the breaker's adaptive second round.

## Stages and helpers

base (code) -> helpers 1: the breaker (Opus), then the classifier (Sonnet) -> encounters (code) -> helpers 2: in-game model batches, replays and re-asks (Sonnet) -> apply (code) -> helpers 3: two coherence judges and one interest judge (fresh Opus, blind transcripts only), the outcome sorter (Sonnet) -> report (code) -> RERUN-2026-12.md -> fresh review (Opus, run by the night job).

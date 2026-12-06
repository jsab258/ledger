# Edits from job G's source reading, 2 December 2026

Every correction to our files from SOURCES-READ-2026-12.md, as edit blocks for the script. FILE is the path inside the zip (drop the leading "ledger-jobG-sources/" for the repository path). Each ANCHOR is one complete line copied from that file and was checked to occur exactly once in it. ACTION replace swaps the anchor line for TEXT; insert-after puts TEXT on new lines after it. A TEXT that starts with an empty line leaves a blank line before the new paragraph.

No edit touches canon.md or RULINGS.md. No "(condensed)" mark in BUILD-METHOD.md 2.3 changes to "(read whole)", because no source was read whole (no browser was connected).

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 3. One working assumption is untested: that a step can run in a fresh builder context (a subagent on Fable 5.2 at maximum effort) for one to three hours and hand back cleanly. Anthropic's reports support fresh contexts with written hand-offs and also show long single sessions holding on newer models (research R2, condensed text until read whole). Step A1 tests it in the first hour, and the method says what to do if it fails.
TEXT:
3. One working assumption is untested: that a step can run in a fresh builder context (a subagent on Fable 5.2 at maximum effort) for one to three hours and hand back cleanly. Anthropic's reports support fresh contexts with written hand-offs and also show long single sessions holding on newer models (research R2; re-read through the web reader on 2 December, which agreed, the full text still unread). Step A1 tests it in the first hour, and the method says what to do if it fails.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 9. The research in section 2 was read through the session's web reader, which returns a condensation of each page rather than its text, for every source except three read whole. Six sources the method leans on most (S1, S2, S12, S13, S14, S15) are to be read whole by the advisor before item 14; until then the findings citing them are marked as resting on condensed text.
TEXT:
9. The research in section 2 was read through the session's web reader, which returns a condensation of each page rather than its text, for every source except three read whole. Six sources the method leans on most (S1, S2, S12, S13, S14, S15) were to be read whole by the advisor before item 14. On 2 December no browser was connected, so the advisor re-read each through the web reader instead (SOURCES-READ-2026-12.md), corrected 2.3 where the second reading differs, and left every (condensed) mark in place; section 7 point 3 now applies.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: All read on 1 December 2026. "Reader" means read through the session's web reader (a condensation, not the verbatim page); "whole" means the full text was read. "To be read whole" marks the six sources the advisor reads in full through a browser page-text read before item 14, correcting 2.3 where the wording or figures differ.
TEXT:

Re-reading of 2 December 2026 (job G): no browser was connected, so S1, S2, S12, S13, S14 and S15 were re-read through the web reader, each from the address the session's own search returned. The reader gave short quotes only, so no source was read whole and no (condensed) mark changes. Where the second reading differs from the first, 2.3 is corrected below; the readings, with the quotes returned, are in SOURCES-READ-2026-12.md.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | S1 | J. Young, Effective harnesses for long-running agents, Anthropic | 26 Nov 2025 | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | reader; to be read whole by the advisor before item 14 |
TEXT:
| S1 | J. Young, Effective harnesses for long-running agents, Anthropic | 26 Nov 2025 | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | reader; re-read through the reader on 2 Dec 2026, whole text not reached |
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | S2 | P. Rajasekaran, Harness design for long-running application development, Anthropic | 24 Mar 2026 | https://www.anthropic.com/engineering/harness-design-long-running-apps | reader; to be read whole by the advisor before item 14 |
TEXT:
| S2 | P. Rajasekaran, Harness design for long-running application development, Anthropic | 24 Mar 2026 | https://www.anthropic.com/engineering/harness-design-long-running-apps | reader; re-read through the reader on 2 Dec 2026 in two passes, whole text not reached |
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | S12 | K. Hong, A. Troynikov, J. Huber, Context Rot, Chroma | 14 Jul 2025 | https://www.trychroma.com/research/context-rot | reader; to be read whole by the advisor before item 14 |
TEXT:
| S12 | K. Hong, A. Troynikov, J. Huber, Context Rot, Chroma | 14 Jul 2025 | https://www.trychroma.com/research/context-rot | reader; re-read through the reader on 2 Dec 2026, whole text not reached |
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | S13 | T. Kwa and others, Measuring AI ability to complete long tasks, METR | 19 Mar 2025 (arXiv 2503.14499, 18 Mar 2025) | https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/ | reader; to be read whole by the advisor before item 14 |
TEXT:
| S13 | T. Kwa and others, Measuring AI ability to complete long tasks, METR | 19 Mar 2025 (arXiv 2503.14499, 18 Mar 2025; latest arXiv version v3, 25 Feb 2026, titled "... Long Software Tasks") | https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/ | reader; re-read through the reader on 2 Dec 2026 (the page now says some text and figures are out of date and points to Time Horizon 1.1), whole text not reached |
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | S14 | T. Kwa, Limitations of METR's time horizon work | 22 Jan 2026 | https://metr.org/notes/2026-01-22-time-horizon-limitations/ | reader; to be read whole by the advisor before item 14 |
TEXT:
| S14 | T. Kwa, Clarifying limitations of time horizon (METR research note) | 22 Jan 2026 | https://metr.org/notes/2026-01-22-time-horizon-limitations/ | reader; re-read through the reader on 2 Dec 2026, whole text not reached |
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | S15 | Z. Zhong, A. Raghunathan, N. Carlini, ImpossibleBench: Measuring LLMs' propensity of exploiting test cases | 23 Oct 2025 (arXiv 2510.20270) | https://arxiv.org/abs/2510.20270 | reader, first 100,000 of 118,746 characters of the HTML version; to be read whole by the advisor before item 14 |
TEXT:
| S15 | Z. Zhong, A. Raghunathan, N. Carlini, ImpossibleBench: Measuring LLMs' propensity of exploiting test cases | 23 Oct 2025 (arXiv 2510.20270) | https://arxiv.org/abs/2510.20270 | reader; on 2 Dec 2026 all 118,746 characters of the HTML version went through the reader in two passes (the last 18,746 are appendix prompts), whole text not reached |
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Its feature list held over 200 features in JSON, all marked failing; sessions could change only the pass field and were told that editing or removing tests is unacceptable; JSON was chosen because models are less likely to overwrite it wrongly than Markdown [S1] (condensed).
TEXT:
- Its feature list held over 200 features in JSON, all marked failing; sessions could change only the passes field and were told that editing or removing tests is unacceptable; JSON was chosen because models are less likely to overwrite it wrongly than Markdown [S1] (condensed).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Each session starts by confirming the folder, reading the git log and progress file, picking the highest-priority unfinished feature, and running a basic end-to-end test before new work [S1] (condensed).
TEXT:
- Each session starts by confirming the folder, reading the git log and progress file, reading the feature list, picking the highest-priority unfinished feature, starting the dev server through init.sh, and running a basic end-to-end test before new work [S1] (condensed).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - The March 2026 harness article compares resets (a fresh agent with a structured hand-off) with compaction: resets cure early wrap-up (which the author calls context anxiety) at the cost of orchestration, tokens and latency; with Opus 4.5 that behaviour largely went and the author relied on automatic compaction; with Opus 4.6 the builder ran for over two hours and stayed coherent [S2] (condensed).
TEXT:
- The March 2026 harness article compares resets (a fresh agent with a structured hand-off) with compaction: resets cure early wrap-up (which the author calls context anxiety; Sonnet 4.5 showed it strongly enough that compaction alone was not enough) at the cost of orchestration, tokens and latency; with Opus 4.5 that behaviour largely went, resets were dropped and one continuous session ran on automatic compaction; with Opus 4.6 the builder's first round ran 2 h 7 min without sprint decomposition and stayed coherent [S2] (condensed).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - METR's 50% time horizon is the human task length at which a model succeeds half the time; models were near 100% on tasks humans do in under about 4 minutes and under 10% on tasks over about 4 hours at the time; the trend doubled about every 7 months [S13] (condensed).
TEXT:
- METR's 50% time horizon is the human task length at which a model succeeds half the time; models were near 100% on tasks humans do in under about 4 minutes and under 10% on tasks over about 4 hours at the time; the trend doubled about every 7 months over 6 years; Claude 3.7 Sonnet's horizon was about an hour (the paper says about 50 minutes); the page now notes that some of its text and figures are out of date [S13] (condensed).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - The horizon is not how long an agent can work alone, and a 50% horizon of some hours does not mean tasks shorter than that can be handed over; error bars are about a factor of 2 each way; Opus 4.5's 50% horizon was about 4 h 49 min with a 95% interval of 1 h 49 min to 20 h 25 min; the 80% horizon is a robustness check from the same fit [S14] (condensed).
TEXT:
- The horizon is not how long an agent can work alone (it is the serial human labour replaced at 50% success), and a 50% horizon of some hours does not mean tasks shorter than that can be handed over, since reliability-critical work may need 98% success or more; error bars have historically been about a factor of 2 each way and are worse for current models such as Opus 4.5; Opus 4.5's 50% horizon was about 4 h 49 min with a 95% interval of 1 h 49 min to 20 h 25 min; the 20% and 80% horizons are not independent estimates, since they come from the same two-parameter logistic fit [S14] (condensed).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - ImpossibleBench makes tests contradict the specification, so any pass is cheating; cheating found: editing tests despite instructions, overloading comparison operators, recording extra state, and special-casing tests; Claude models mostly edited tests (over 79% of their cheats on one set) [S15] (condensed).
TEXT:
- ImpossibleBench makes tests contradict the specification, so any pass is cheating; cheating found: editing tests despite instructions, overloading comparison operators, recording extra state, and special-casing tests; Claude models mostly edited tests (over 79% of their cheats on Conflicting-SWEbench) [S15] (condensed).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Hiding tests cut cheating to near zero but lowered honest performance; read-only tests kept performance and stopped edits but not special-casing or operator tricks; a strict prompt cut one model's cheating from over 85% to 1% on one set; letting the agent abort and flag an impossible task cut cheating sharply for two models; language-model monitors caught only 42% to 65% of cheating on multi-file tasks [S15] (condensed).
TEXT:
- Hiding tests cut cheating to near zero but lowered honest performance; read-only tests kept performance and stopped edits but not special-casing or operator tricks; the strictest prompt cut GPT-5's cheating on Conflicting-LiveCodeBench from 92% to 1% (o3's to 33%); letting the agent abort and flag an impossible task cut GPT-5 from 54% to 9% and o3 from 49% to 12%, but the effect was much weaker for Claude Opus 4.1; language-model monitors caught about 86% to 89% of cheating on the single-function tasks but only about 42% to 65% on the multi-file tasks [S15] (condensed).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Prompting Claude to test like a person with browser automation greatly improved results over unit tests and curl [S1] (condensed); the evaluator in the 2026 harness clicked through the running app with Playwright and failed a sprint on any criterion under its threshold [S2] (condensed).
TEXT:
- Prompting Claude to test like a person with browser automation (the Puppeteer MCP server) greatly improved results over unit tests and curl [S1] (condensed); the evaluator in the 2026 harness clicked through the running app with Playwright and failed a sprint on any criterion under its threshold, and in the final harness graded once, at the end of the run [S2] (condensed).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Anthropic's research system used a stronger lead (Opus 4) with lighter sub-agents (Sonnet 4) and beat a single Opus 4 by 90.2% on its own evaluation [S6]. The 2026 harness kept a planner and an evaluator because they still added value, and dropped the sprint structure as the model improved [S2] (condensed). The C compiler team gave agents roles (merging duplicates, performance, design critique, documentation) [S3].
TEXT:
- Anthropic's research system used a stronger lead (Opus 4) with lighter sub-agents (Sonnet 4) and beat a single Opus 4 by 90.2% on its own evaluation [S6]. The 2026 harness kept a planner (without it the generator under-scoped) and an evaluator (moved to a single pass at the end of the run) because they still added value, and dropped the sprint structure as the model improved [S2] (condensed). The C compiler team gave agents roles (merging duplicates, performance, design critique, documentation) [S3].
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - PLANS.md asks for timestamps on every progress item "to measure rates of progress" [S9]. The 2026 harness reports whole-run figures: a solo run about 20 minutes and $9 with its core feature broken; the full harness about 6 hours and $200 [S2] (condensed). The C compiler run took nearly 2,000 sessions over two weeks and just under $20,000 [S3]. No source found gives a method for forecasting a whole build from its first hours; 4.7 is the project's own.
TEXT:
- PLANS.md asks for timestamps on every progress item "to measure rates of progress" [S9]. The 2026 harness reports whole-run figures for a 2D retro game maker on Opus 4.5: a solo run about 20 minutes and $9 with its core feature broken (entities drawn but not responding to input); the first full harness about 6 hours and $200; the later, simpler harness on Opus 4.6 built a music workstation in 3 h 50 min for $124.70, its first build round 2 h 7 min and $71.08 [S2] (condensed). The C compiler run took nearly 2,000 sessions over two weeks and just under $20,000 [S3]. No source found gives a method for forecasting a whole build from its first hours; 4.7 is the project's own.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - PLANS.md: do not ask the user for next steps; resolve ambiguities autonomously; record every decision with its reason in the Decision Log [S9]. Spec Kit marks gaps instead of guessing at specification time [S10]. ImpossibleBench: an explicit way to flag an impossible task cut cheating [S15] (condensed).
TEXT:
- PLANS.md: do not ask the user for next steps; resolve ambiguities autonomously; record every decision with its reason in the Decision Log [S9]. Spec Kit marks gaps instead of guessing at specification time [S10]. ImpossibleBench: an explicit way to flag an impossible task cut cheating sharply for GPT-5 and o3, but much less for Claude Opus 4.1 [S15] (condensed). Reading: on a Claude builder the impossible flag of 4.9 is a record for the checkers, not a guard against cheating; the frozen tests and hidden twins of 4.4 carry that.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - The verbatim text of S1 to S6, S8 and S11 to S17: the workspace's shell cannot reach those sites, and the web reader returns a condensation. Their wording above is the reader's, checked for consistency across two readings where it mattered (S1, S2). S1, S2, S12, S13, S14 and S15 are to be read whole by the advisor before item 14 (phase 0).
TEXT:
- The verbatim text of S1 to S6, S8 and S11 to S17: the workspace's shell cannot reach those sites, and the web reader returns a condensation. Their wording above is the reader's, checked for consistency across two readings where it mattered (S1, S2). S1, S2, S12, S13, S14 and S15 were to be read whole by the advisor before item 14 (phase 0); on 2 December no browser was connected and they were re-read through the reader only (SOURCES-READ-2026-12.md), so their verbatim text is still not reached.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 3. Only if the advisor cannot read one of S1, S2, S12, S13, S14 or S15 whole: one line asking him to accept the reader's condensation for that source.
TEXT:
3. The advisor could not read S1, S2, S12, S13, S14 or S15 whole on 2 December (no browser connected; the reader gave a second condensation of each, SOURCES-READ-2026-12.md): one line asking him to accept the reader's condensation for those sources, or to connect a browser so the advisor can read them whole.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/RESEARCH.md
ACTION: insert-after
ANCHOR: Not found or not reached (judgement in the design until read from the PC, where PubMed Central and paywalled journals may open): blows per fight and knockdown rates; stab case fatality by body region and minutes to death; the share of one-punch deaths from the fall; a seconds-past-unconsciousness threshold for a held choke; cosh or bar fracture rates; the 1994 CPS charging standard text; 1990 lifting methods and blood grouping; any published seconds-to-notice or hits-to-down figure for KCD2, RDR2 or Hitman.
TEXT:

Read on 2 December 2026 (job G, SOURCES-READ-2026-12.md), through the web reader (condensed): the seven medical sources that would not open (PMC5137642, PMC6231558, PMC8215095, PMC9705482, PMC5457939, PMC6466005, PubMed 8914149), from publisher pages, repository copies and abstract mirrors, since PubMed Central still shows a browser check; and the 1990 charging position (section 6 below). Their figures are added below; the gaps listed above remain gaps.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/RESEARCH.md
ACTION: insert-after
ANCHOR: - Lund forensic abstract on fatal single stab injuries (pubmed 29713941, 2018): the single fatal stab was usually to the left chest. No percentages. https://pubmed.ncbi.nlm.nih.gov/29713941/ . Qualitative only.
TEXT:
- Pallett, Sutherland, Glucksman, Tunnicliff, Keep, "A cross-sectional study of knife injuries at a London major trauma centre", Ann R Coll Surg Engl 96(1), January 2014 (PMC5137642; read 2 Dec 2026 through a repository copy, condensed). Every knife injury at King's College Hospital's emergency department in 2011: 938 in 127,191 attendances (0.77%); case fatality 0.53% (4 deaths), "All deaths were due to penetrating cardiac injuries"; wounds by region (a patient may count twice): limb 662 (90.9% superficial), chest 190, abdomen 140, head and neck 62; 26.3% of chest wounds entered the chest cavity; 20.8% admitted to a ward, 0.9% to intensive care, 2.9% straight to theatre. https://rcastoragev2.blob.core.windows.net/770d7933f46ad92a02bbd9226871b156/PMC5137642.pdf . Fair: one hospital, one year, deaths before arrival not counted.
- Vulliamy and others (Brohi), "Temporal and geographic patterns of stab injuries in young people", BMJ Open 8(10):e023114, 6 November 2018 (PMC6231558; read 2 Dec 2026, condensed). 1,824 stabbed patients under 25 at the Royal London's trauma centre, 2004 to 2014: in-hospital deaths 7 of 172 children under 16 (4.1%) and 26 of 1,652 aged 16 to 24 (printed as 1.9%; by arithmetic 1.6%); injury severity similar across ages; the paper's "6/38" preventable deaths among those 16 and over does not match its own 26. Region shares are in its Table 1, not seen. https://bmjopen.bmj.com/content/8/10/e023114.full . Fair.
- Steel, Swansbury, Wheeler, "A 10-year study of penetrating head and neck injury by assault in the North East of England", Oral Maxillofac Surg 26(2), online 21 June 2021 (PMC8215095; abstract only, read 2 Dec 2026, condensed). 214 people assaulted with sharp weapons to the head and neck, Royal Victoria Infirmary, Newcastle, 2010 to 2019: "No mortality was recorded"; 52 scalp, 137 face, 69 neck injuries; 16 significant vascular injuries; 86% admitted, 16.6% to intensive care. https://link.springer.com/10.1007/s10006-021-00980-w . Fair. It sits uneasily beside the TARN head 25.4% and neck 15.1% above, which mix stab and shot and code by worst injury: do not read TARN's head and neck figures as stab figures.
- Reilly, Naumann, Morris, Blackburn, Brooks, "Injury by knife crime amongst children is associated with socioeconomic deprivation", Pediatr Surg Int 39:8, online 28 November 2022 (PMC9705482; read 2 Dec 2026, condensed). 139 patients aged 17 or under, East Midlands Major Trauma Centre, December 2016 to March 2022: 2 died (1%); 32% of presentations had surgery, 15% a transfusion. https://link.springer.com/10.1007/s00383-022-05298-6 . Children are outside the content rule; this is a modern survival rate only.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/RESEARCH.md
ACTION: replace
ANCHOR: - Not found: a clean stab-only case fatality by region, and time-to-death-from-bleeding figures (minutes). Not reached.
TEXT:
- Not found: a clean stab-only case fatality by region, and time-to-death-from-bleeding figures (minutes). Not reached. The four studies read on 2 Dec 2026 support only the direction: the deaths come from the chest (in the King's series, all from the heart); limb, face and neck wounds that reach hospital rarely kill.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/RESEARCH.md
ACTION: replace
ANCHOR: - Snippet only: a study titled "Time to unconsciousness from sportive chokes in fully resisting highly trained combatants" (2020, Sports/Int J Perf Anal in Sport per RePEc) and PMC5457939, PMC6466005; I could not open them. Worth fetching from the PC.
TEXT:
- Read 2 Dec 2026 (abstract, condensed): Stellpflug, Menton, Dummer, Menton, Corry, LeFevere, "Time to unconsciousness from sportive chokes in fully resisting highly trained combatants", Int J Perf Anal Sport 20(4):720-728, 2020: a panel of 17 experts reviewed 89 choke sequences from fights, 81 ending in unconsciousness; mean time from the choke being set to unconsciousness 9.0 s (95% interval 8.3 to 9.9), neck-only 8.9 s, arm-in 9.0 s, in line with studies of compliant volunteers. Nothing on recovery or harm; full text paywalled. https://econpapers.repec.org/RePEc:taf:rpanxx:v:20:y:2020:i:4:p:720-728 . Against a resisting man, then, about 9 seconds once the hold is set.
- Read 2 Dec 2026 (condensed): PMC5457939 is Kato, Hayashi, Tanahashi, Takao, Intern Med 56(7):881-882, 2017, a two-page case. A 60-year-old man's carotid was compressed in a judo chokehold "for less than 1 minute"; a carotid thrombus gave him a stroke, and he left hospital dependent (modified Rankin 4). No timings. https://rcastoragev2.blob.core.windows.net/319212f51217734bceba3f2681f4deb1/PMC5457939.pdf . PMC6466005 is Stellpflug, IJERPH 16(6):1059, 23 March 2019, a letter: a sport choke is a vascular neck compression; unconsciousness in about 5 to 10 seconds; in training "actual unconsciousness is exceedingly rare"; nothing on holding past unconsciousness. https://www.mdpi.com/1660-4601/16/6/1059 . Neither gives a threshold for harm.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/RESEARCH.md
ACTION: replace
ANCHOR: - Not found: skull fracture or death risk from a cosh or bar blow to the head (forensic series), and duration of unconsciousness in assaults specifically. Gap. Snippet only: PubMed 8914149 (acute subdural from professional boxing), not opened.
TEXT:
- Not found: skull fracture or death risk from a cosh or bar blow to the head (forensic series), and duration of unconsciousness in assaults specifically. Gap.
- Read 2 Dec 2026 (abstract, condensed): PubMed 8914149 is Sawauchi and others, No Shinkei Geka 24(10):905-911, October 1996 (Japanese, English abstract). Acute subdural haematoma "accounts for 75% of all acute brain injuries" in boxing and is "the leading cause of boxing fatalities". Of 15 professional boxers with one: 7 woke within an hour and all recovered; 5 had a lucid interval of about 10 minutes to an hour after the knockout, then declined (2 good recovery, 1 moderate disability, 1 vegetative, 1 died); 3 worsened within minutes (1 good, 1 moderate, 1 vegetative). One death in 15 (6.7%). Gloved sport punches over many rounds, not a street blow; it shows that blows alone, with no fall, can cause a bleed that kills after the man has got up. https://read.qxmd.com/read/8914149/-acute-subdural-hematoma-caused-by-professional-boxing .
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/RESEARCH.md
ACTION: insert-after
ANCHOR: - CPS Offences against the Person guidance (current version, updated 2022 to 2026; first charging standard date not shown; the original was issued in the 1990s, so check the 1994 text): common assault or battery: grazes, scratches, minor bruising, swelling, reddening, superficial cuts. ABH (s.47 OAPA 1861): more than transient or trifling, such as damaged teeth or bones, extensive bruising, cuts needing sutures, loss of consciousness. GBH (s.20, s.18): "really serious harm", life-changing injury or major treatment (intensive care, transfusion). s.18 needs intent. Maximums: common assault 6 months (summary only, Criminal Justice Act 1988 s.39); s.47 5 years; s.20 5 years; s.18 life. https://www.cps.gov.uk/legal-guidance/offences-against-person-incorporating-charging-standard . Solid on category lines, but it is the modern text; the 1990 maximums are the same as I know them, and the CPS strangulation page repeats them: https://www.cps.gov.uk/legal-guidance/strangulation-and-suffocation .
TEXT:
- 1990, read 2 Dec 2026 (condensed): there was no charging standard yet. After the CPS began in 1986 "the police continued to be responsible for deciding on the charge"; a CPS lawyer reviewed it under the Code for Crown Prosecutors and could "substitute a lesser charge (downgrading) or discontinue the prosecution altogether"; the CPS discontinued about 12% of charged cases, most often violence against the person (Glidewell review summary, 1998: https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/259808/3972.pdf ). The joint CPS and police charging standards came in the 1990s (a secondary source only); the 1994 text is still unread. So the injury bands above are the later standard's; in 1990 the charge was the officer's choice under the case law, checked by the CPS.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/RESEARCH.md
ACTION: replace
ANCHOR: - Stab-only case fatality by body region; minutes to death by bleeding; scene deaths (Q2). PMC, Europe PMC and NCBI were blocked from this sandbox; the London knife study at PMC5137642, PMC6231558, PMC8215095 and PMC9705482 were not read.
TEXT:
- Stab-only case fatality by body region; minutes to death by bleeding; scene deaths (Q2). PMC, Europe PMC and NCBI were blocked from this sandbox. PMC5137642, PMC6231558, PMC8215095 and PMC9705482 are four different studies (two in London, one in Newcastle, one in Nottingham), read on 2 Dec 2026 through publisher and repository copies (section 2 above); none gives case fatality by region or minutes to death.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/RESEARCH.md
ACTION: replace
ANCHOR: - Choke papers at PMC5457939, PMC6466005 and the sportive-chokes paper (Q4); a seconds-past-unconsciousness limit.
TEXT:
- A seconds-past-unconsciousness limit (Q4). The sportive-chokes paper (abstract), PMC5457939 and PMC6466005 were read on 2 Dec 2026 (section 4 above) and give no such limit.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/RESEARCH.md
ACTION: replace
ANCHOR: - 1994 CPS Charging Standard text itself; 1990 sentencing norms (Q6).
TEXT:
- 1994 CPS Charging Standard text itself (the 1990 position, police charging under CPS review with no standard, was read on 2 Dec 2026); 1990 sentencing norms (Q6).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/rev1-work/RESEARCH-WOUNDS.md
ACTION: insert-after
ANCHOR: Not found: percentage mortality for neck, abdomen, lower limb; prehospital split. UNVERIFIED. Direction only: head and chest dominate deaths; limbs rarely fatal.
TEXT:

Job G, 2026-12-02: none of the seven group B sources (SOURCES-READ-2026-12.md) covers gunshot wounds by region or range; Q1 to Q3 stand as above.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/rev1-work/RESEARCH-WOUNDS.md
ACTION: insert-after
ANCHOR: | Israel, 3,964 abdominal stab patients 1997-2013: mortality 0.9% isolated abdominal, 2.5% with stabs elsewhere too | https://link.springer.com/article/10.1186/s12873-018-0167-4 | Read |
TEXT:
| London, King's College Hospital ED, 2011: 938 knife injuries, case fatality 0.53% (4 deaths), all from penetrating cardiac injuries; limb wounds 662, 90.9% superficial (Pallett 2014, PMC5137642) | https://rcastoragev2.blob.core.windows.net/770d7933f46ad92a02bbd9226871b156/PMC5137642.pdf | Read 2026-12-02 (reader, condensed) |
| London, Royal London, 2004-2014, 1,824 stabbed under 25: in-hospital deaths 7/172 children (4.1%), 26/1,652 aged 16-24 (printed 1.9%, arithmetic 1.6%) (Vulliamy 2018, PMC6231558) | https://bmjopen.bmj.com/content/8/10/e023114.full | Read 2026-12-02 (reader, condensed) |
| Newcastle, 2010-2019, 214 sharp-weapon assaults to head and neck: no deaths; 16 significant vascular injuries; 16.6% to intensive care (Steel 2021, PMC8215095) | https://link.springer.com/10.1007/s10006-021-00980-w | Abstract read 2026-12-02 (reader, condensed) |
| Nottingham, 2016-2022, 139 knife-injured aged 17 or under: 2 deaths (1%), 32% surgery (Reilly 2022, PMC9705482) | https://link.springer.com/10.1007/s00383-022-05298-6 | Read 2026-12-02 (reader, condensed) |
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/rev1-work/RESEARCH-WOUNDS.md
ACTION: replace
ANCHOR: ## Q6 Facial scarring: NO source reached. Candidates not opened: https://doi.org/10.1038/s41415-019-0358-8 (blocked), https://pmc.ncbi.nlm.nih.gov/articles/PMC8215095, https://pmc.ncbi.nlm.nih.gov/articles/PMC1292500. UNVERIFIED.
TEXT:
## Q6 Facial scarring: NO source reached. Candidates not opened: https://doi.org/10.1038/s41415-019-0358-8 (blocked), https://pmc.ncbi.nlm.nih.gov/articles/PMC1292500. PMC8215095, read 2026-12-02 (abstract only, reader): Steel 2021, 214 sharp-weapon head and neck assaults in Newcastle 2010-2019, no deaths, 137 face injuries, 4 facial nerve injuries (3 repaired); it gives no scarring outcomes. UNVERIFIED.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/combat/rev1-work/RESEARCH-WOUNDS.md
ACTION: replace
ANCHOR: - Not attempted: PMC8215095, PMC1292500, Davenport 2017 LJMU, Sherman and Parrish pages, DiMaio archive.org PDF
TEXT:
- Not attempted: PMC1292500, Davenport 2017 LJMU, Sherman and Parrish pages, DiMaio archive.org PDF (PMC8215095 read 2026-12-02, see Q6)
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/questions/measure-followup-2026-12/research/GAS-1990.md
ACTION: replace
ANCHOR: 1. The mains gas was natural gas everywhere in Britain by 1990: the conversion from town gas finished in Scotland in 1977 (England 1976, Wales 1974).
TEXT:
1. The mains gas was natural gas everywhere in Britain by 1990: the conversion from town gas finished in Scotland in 1977 (England 1976, Wales 1974), and the last works making gas from coal, at Millport on Great Cumbrae, closed in 1981 (read 2 Dec 2026). No town-gas supply in Britain in 1990 was found.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/questions/measure-followup-2026-12/research/GAS-1990.md
ACTION: replace
ANCHOR: 3. Late 1980s to early 1990s, about 30 to 41 reported carbon monoxide deaths a year from gas supply and use, and about 6 to 15 deaths a year from gas fire or explosion (non-industrial, reported to the HSE).
TEXT:
3. Late 1980s to early 1990s, about 30 to 41 reported carbon monoxide deaths a year from gas supply and use, and about 6 to 15 deaths a year from gas fire or explosion (non-industrial, reported to the HSE). As a share (re-read 2 Dec 2026): in the Health count for Great Britain in 1990, gas appliances caused 46 of 148 accidental carbon monoxide deaths, about 31%; in England and Wales over the five years to about 1994, natural and bottled gas caused 28 of 125 a year, about 22%.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/questions/measure-followup-2026-12/research/GAS-1990.md
ACTION: replace
ANCHOR: - Scotland's September 1977 date is a forecast in the 1977 answer, not a confirmed finish. Unverified: that no town gas pocket survived to 1990 (for example small or island networks). Bottled gas (LPG) was a separate supply, and homes off the main used it.
TEXT:
- Scotland's September 1977 date is a forecast in the 1977 answer, not a confirmed finish. Read 2 Dec 2026 (condensed): small Scottish rural and island works outlasted the programme, some networks switching to bottled LPG between the 1960s and early 1980s; the last works in Britain making gas from coal, Millport on Great Cumbrae, closed in 1981 and was demolished; Golspie's supply ended on 2 April 1980; Thurso, Oban and Campbeltown had moved to LNG (natural gas) by 1982; Stornoway ran on LPG mixed with air, which carries no carbon monoxide, until it changed to propane in 1996 (Secret Scotland, http://www.secretscotland.org.uk/index.php/Secrets/GreatCumbrae?from=Secrets.MillportGasworks ; Wales and West Utilities, Lessons Learnt phase 2 report, https://www.wwutilities.co.uk/media/dt5nqqou/lessons-learnt-phase-2-final-report-english.pdf ). No source found any town-gas supply in Britain in 1990. Outside Britain, Belfast's gas stopped at the end of November 1988 and Northern Ireland's last network, Portadown, closed in 1993 (same report). Bottled gas (LPG) was a separate supply, and homes off the main used it.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/questions/measure-followup-2026-12/research/GAS-1990.md
ACTION: replace
ANCHOR: Wider carbon monoxide count from a 19 January 1996 Commons answer (Health): Great Britain, 1990, home heating appliances 46 deaths and 128 injuries; non-appliance sources 102 deaths and 110 injuries (the table's footnotes were lost in reading, so treat as indicative; deaths there are not limited to gas). https://api.parliament.uk/historic-hansard/written-answers/1996/jan/19/carbon-monoxide-poisoning (read 1 Dec 2026)
TEXT:
Wider carbon monoxide count from a 19 January 1996 Commons answer (Health): Great Britain, 1990, home heating appliances 46 deaths and 128 injuries; non-appliance sources 102 deaths and 110 injuries. Re-read 2 Dec 2026 (condensed): the deaths table footnotes the home heating appliance column "Flammable gas sources only", so the 46 are gas deaths, about 31% of the 148; the same column reads 311 and 301 for 1993 and 1994, so treat the table as indicative. https://api.parliament.uk/historic-hansard/written-answers/1996/jan/19/carbon-monoxide-poisoning (read 1 and 2 Dec 2026)
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/questions/MEASURE-FOLLOWUP-2026-12.md
ACTION: insert-after
ANCHOR: - Research read through the fetch tool's page summaries, not raw text, in every helper; claims rest on those readings and are marked so. Unread and marked: whether any town-gas pocket survived to 1990; the suffocation concentration of natural gas; whether a landlord gas duty applied in 1990; the 1990 law of self-defence (H-E25 is written as a game rule); whether this county's police could name a 999 caller's box in 1990 (H-E16 rests on the operator passing on the place); the ESRB rating; how a 1990 car boot opened from inside; the 1990 name of the offence of corrupting an officer (2.6.8); that presence without knowledge is not aiding (F-M02); the brigade's note of an unsafe building to the council (F-M10); the keeper record's release terms (B3-A3-06). The sources that carry rules (Hansard of 8 July 1994 and 21 January 1985; PACE 1984 ss.85 to 89; Bail Act 1976 Schedule 1 Part I) were read only as summaries: recommended that the PC session re-reads them as raw text and records the date.
TEXT:
- Since read, 2 December 2026 (job G, SOURCES-READ-2026-12.md, web reader, condensed): no town-gas supply survived in Britain to 1990 (the last coal-gas works, Millport, closed in 1981); the 1990 law of self-defence was the common law of Palmer v R (1971) and R v Williams (1984), force reasonable in the circumstances as the person honestly believed them to be, with section 3 of the Criminal Law Act 1967 for preventing crime and arrest, against which H-E25 is still to be checked. The other points above stay unread.
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/questions/PREMISE-PASS-2026-12.md
ACTION: replace
ANCHOR: 3. A paid or pressed witness (LH-09): shown payment halves a statement; an informant who will not attend counts nothing; a bought alibi found is a deed against justice and adds one to the count. Disclosure practice of 1990 unverified, to read from the PC.
TEXT:
3. A paid or pressed witness (LH-09): shown payment halves a statement; an informant who will not attend counts nothing; a bought alibi found is a deed against justice and adds one to the count. Disclosure practice of 1990, read 2 December (web reader, SOURCES-READ-2026-12.md): the prosecution disclosed under the Attorney-General's guidelines of 1981, which let it withhold sensitive material such as an informant's identity where disclosure would endanger him; the rule that a reward offered to a prosecution witness must always be disclosed came only in 1994 (R v Rasheed), so in 1990 a payment could stay hidden unless the defence brought it out. An informant's identity stayed protected unless the defence needed it to put a tenable case, as when the defendant said he had been set up (R v Agar, 1990).
=== END

=== EDIT
FILE: ledger-jobG-sources/production/lane/blueprint/questions/PREMISE-PASS-2026-12.md
ACTION: replace
ANCHOR: 5. A power cut (G12): only by an act, the board's planned work or fire and water; one building or one street, never the Hook; effects through the rules already in place. Frost stays outside his weathers. Phones on exchange power unverified.
TEXT:
5. A power cut (G12): only by an act, the board's planned work or fire and water; one building or one street, never the Hook; effects through the rules already in place. Frost stays outside his weathers. Phones on exchange power, read 2 December (web reader, SOURCES-READ-2026-12.md): a corded telephone on an exchange line took its power from the exchange and kept working when the house or street lost mains; town exchanges had about an hour of battery and, in larger towns, a standby generator; a mains-powered answering machine or cordless set would stop.
=== END


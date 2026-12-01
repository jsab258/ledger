# Fresh review of job w1b (stage 1's leftovers)

Reviewer: a fresh Opus 5.5 subagent, 1 December 2026, on lane-2026-11 at d4fce6da. I checked against the sources: scenes 01 to 04 in both versions, CAST.md, canon's content rule (origin/wip), and the data itself. I did not take the evidence file's word for anything. No web, no commits.

## Verdict: FAIL, 3 must-fixes

The writing is good and the claims are true. Every count in WRITING-STAGE1B-2026-12.md that I recounted matches (section "What I checked"). There are no content-rule breaches, no American words, no em-dashes, and nobody names him in street talk. No Frank line asks the way or a favour, and no file under production/lane/story/ was changed by this job.

The FAIL is about conditions. Three conditions are wrong in a way that will put false lines in the game:
- the Ledger records a scene Frank was not at;
- two lines play on the refusal path, where scene 03 says the arrangement has ended;
- one line whose condition lives only in its "for" fires on the wrong deed.

All three are small data edits. None needs rewriting.

## Must-fixes

1. **ledger-texts.json, job_steps.job1.kept_words: count, van, last_line, back, next.** Each is gated only on story `envelope_down`. line-situations.json defines that state as the envelope reaching the man "carried by Frank or by a go-between". So on the go-between route (cards 3 and 9: Ron, Kevin or Terry carries it), Frank's own book would still keep the torch count ("Eleven."), the words to the van, "Somebody's started writing you down", "He always had that back" and "Right. Wednesday, same again". He was not there for any of it, and the Ledger keeps only what Frank saw, heard or was told. On that route the man says something different anyway ("Wednesday. Tell him I said him.", s1.route.old_firm_man.03).
   - Fix: add `"path": ["carry_by_frank"]` to the "when" of all five. The `to_ron` line already has it, so follow that.

2. **line-situations.json, paths.carry_by_ron (set_by), and the lines it drives.** carry_by_ron's set_by includes "S03's fallback after a no (Ron walks it down alone)". That means two lines play on the `ask_refused` path:
   - story.json s1.route.ron_kirby.01: "He took it. Read it by torch, sent the van off, give it me back. Wednesday, he says. You."
   - story.json s1.l03.old_firm_man.02: "Ron. It's you, then, not him. I'll take it. Tell him I noticed."

   Scene 03's variant has the man tell Ron "they're done with us". There is no Wednesday.
   - Fix: delete the refusal clause from carry_by_ron's set_by, so Ron's walk with the no is `ask_refused` alone.
   - In envelope_down's "means", say that the refusal walk does not set it. Otherwise ron_ask.yes.03, landing_name.yes.04 and must-fix 1's lines can fire after a no.

3. **lines/own-julie_kettlewell.json, julie_kettlewell.s1.greeting_regard_angry.02** ("Come for the bus fare and all?"). Its "for" says "after he took what was in her purse for the nine". That condition sits only in "for": there is no "when", and its deed is `threat`, so it would also play after any threat. Brief item 5 asked for exactly this kind of line to be moved.
   - Fix: add a path to line-situations.json, for example `julie_purse_taken` ("he took what her purse held for the nine", set by decision.s1.debt_julie, outcome take).
   - Put `"when": {"path": ["julie_purse_taken"]}` on this line.
   - frank.s1.debt_julie.take.01 then sets it.

## Should-fixes

1. **frank.json frank.s1.landing_name.yes.03**, "Yes. Mickey's. Eleven lines, counted." This tells the man the envelope was opened. Scene 03 says that on the opened route "Nothing changes in the man's lines", and Frank's count comes "a beat behind him". `until_day tue` also stops the line on a first ask that falls on Wednesday.
   - Suggest: "Yes. Mickey's." plus a look, or drop the count from the line.
2. **frank.s1.debt_julie.terms.01**, "Two pound a Friday. Four Fridays." comes to £8 against her £9. A man who counts aloud should not short the sum. The decision's own outcome reads "four Fridays and the odd pound after".
   - Suggest: "Two a Friday. Four Fridays. The odd pound after." (8 words).
3. **story.json s1.stf.carry.pc_haigh.01** (path carry_by_frank only). In Ron's coat, whoever sees him on the quay "holds a shape, not a man" (scene 02), yet Haigh says it to his face.
   - Add carry_in_suit, or write a coat version in the style of Hal's "A dark coat went down at ten. Whose, I wonder?".
4. **story.json s1.route.ron_kirby.04** ("I'll have that back. It wants carrying again Friday."). It is gated on Wednesday only. Its "for" has Ron taking the empty envelope at the wall, which needs a carry by Frank.
   - Add `"path": ["carry_by_frank"]`. If Monday's carry must be meant, add `"story": ["envelope_down"]` too.
5. **tools/wave2/check_wave2.py check_when** reads only lines/*.json. The 60-odd "when" records nested in ledger-texts.json and letters-and-print.json (kept_words, more_lines, open items) are not checked. I checked them by script and every id is defined today.
   - Extend the check to those two files.
6. **Two rewrites read less clearly than what they replaced** (reader-check-w1b/rewrites.json):
   - frank.s1.two_minutes.yes.01, "Yes. Two telephones, one Pauline. Mine.": a player picking it cannot tell that it means "I'll take this call".
   - frank.s1.fare_off_book.keep.01, "One stop. Who's turning my pages?": the outcome is "asks who reads the book".
   - Suggest "Yes. Give it here. Mickey's." and "Who reads my book after me?".
7. **Act-template notes.**
   - frank.s1.act_promise.promise.03 cites "N02 step 3: to Ron, the next carry is his", which scene 02's Ron answers with "They'd not take it".
   - act_rumour.rumour.01 cites June, whose ask is prototype only.
   - act_insult.insult.02 says "He counted right" after a {person} who may be a woman: make it "They counted right" or "Counted right".
8. **ledger-texts.json day_book.db_count_nothing** quotes Sheila from lines/story.json (s1.the_count.sheila_dunn.10), not from the scenes. It is marked to_check. Even so, section 2's "every quotation matched by script against scenes 01 to 04" should say "all but one, which is the written count line".
9. **More "for"-only conditions** that the screen's regex misses:
   - lee_drewery.s1.greeting_regard_angry.02 ("the day after Frank put him down": path fight_lee is missing);
   - gordon_leckenby.s1.ask.01 ("once he has been to the landing twice": that is D15, which is stage 2's, so remove `stage1` or give it a state).
10. Minor: s1.key_fact.ron_kirby.01 is `until_day mon`, but when the ask passes unasked the same beat comes on the Wednesday.
11. Minor: frank.s1.f1_call.walk.01, "Now, Ron. The chapel yard.", is an order. It is not asking the way, since scene 01 has Sheila offer "Ron'll walk you up". Keep it.

## What I checked, and how much

- **Story lane untouched.** I listed the files changed by commits 0de1d0ac and d4fce6da (git show --name-only): neither touches production/lane/story/. The only story-lane files in f02f4d85..HEAD are the two Gemini files from 5889095a, which is not this job. The working tree is clean.
- **Checks.** validate_data reports 344 of 344 passed. screen_stage1.py screened 2,347 lines with 0 fails. I also ran my own checks:
  - every "when" story or path id, across lines/, ledger-texts.json and letters-and-print.json (409 records), is defined;
  - every situation used by frank.s1.* and s1.stf.* is listed in line-situations.json;
  - the 171 moved lines changed only "when", and the two other edits are status notes, so no merge wrote to the wrong field;
  - the five rewrites are applied in frank.json, and every draft line is in the data.
- **Counts recounted, all true:**
  - Frank's s1 lines: 359 (69 yes, 66 no, 72 keep, 19 twice, 94 outcome, 39 act); 81 carry "when"; longest 7 words; all 33 decisions have yes, no and keep.
  - Said to his face: 268 remarks; 27 deed kinds, each with all five witness kinds; 107 seen and 161 told; speaker counts as stated; longest 19 words.
  - Moved lines: 171 (57 / 31 / 30 / 30 / 21 / 2 as stated).
  - Letters: 76 lines checked, 22 disagreeing.
  - Ledger: 40 changes.
- **Read word for word:**
  - all 359 of Frank's s1 lines, against the decision list and scenes 01 to 04;
  - all 268 said-to-face remarks;
  - all 171 moved lines with their "for" and "when";
  - every changed or new Ledger text (job1, f1, open items, day book, carry, people card) and every changed letter line.
- **Quotations.** I matched all 73 quotations in ledger-texts.json by script against both versions of scenes 01 to 04. The misses are pre-existing texts, template words and db_count_nothing (should-fix 8). The two quotes found only in scenes/01 or scenes/04 are flagged by the writer with "if".
- **Content rule, voice, names.**
  - Content rule: alcohol, gambling and children screened by meaning. The jumble sale, the football result and the snooker hall are canon places or facts, and nothing is bet or drunk. Father Walsh's "son" is a form of address to an adult.
  - No slurs, no sexual content.
  - No em-dashes in any new string.
  - No American words.
  - No street line names Frank or Nowak.
  - Frank never asks the way or a favour.
  - Sums and facts checked against the scenes: the debts make 156 (22, 30, 15, 9, 80), the fare £2.80, Haigh 45, Monday 15 October 1990.

## Re-check (1 December 2026, same reviewer, uncommitted working tree on d4fce6da)

### Verdict: FAIL, 1 new must-fix (the first three are mended)

I re-ran both checks on the working tree. validate_data passes 344 of 344. screen_stage1.py screens 2,347 lines with 0 fails. I read the whole git diff: 10 files, 80 lines in and 28 out.

The new must-fix comes from mended must-fix 2. envelope_down now says it is "never set by Ron walking down Frank's refusal". That is right for the Ledger and for Frank's "Same as Monday" lines. It is wrong for the seven lines about the van and the lodger. Scene 03's variant has the man read the sheet when Ron walks the no down, "exactly as above, van and all". So the van still leaves and Danny's lodger still stays out all night, and those lines should still play.

**Must-fixes from the first pass, all mended:**
1. In ledger-texts.json, job1 kept_words count, van, last_line, back and next now also need path carry_by_frank.
2. carry_by_ron's set_by no longer covers the refusal walk, and envelope_down's meaning excludes it. s1.route.ron_kirby.01 and s1.l03.old_firm_man.02 no longer fire after a no.
3. julie_kettlewell.s1.greeting_regard_angry.02 now needs path julie_purse_taken, which is defined in line-situations.json.

**Should-fixes taken, each checked:**
- landing_name.yes.03 now reads "Yes. From the office. Mickey's." It no longer tells the man the envelope was opened.
- debt_julie.terms.01 now reads "Two a Friday, four Fridays, odd pound after." That makes nine, in 8 words.
- s1.stf.carry.pc_haigh.01 now needs carry_in_suit.
- s1.route.ron_kirby.04 now needs carry_by_frank.
- The two unclear rewrites are replaced, and the rewrite notes say why.
- act_insult.insult.02 now reads "Counted right." with no "He".
- Section 2 of the evidence file now says the quotes matched "all but one".
- Lee's day-after line now needs fight_lee.
- Gordon's parcel line now starts from week 2.
- Ron's watch line now runs until Wednesday.
- Section 10 of the evidence file is accurate. It lists should-fix 5, the nested "when" check, as left open, along with the two act-template notes.

**New must-fix:**

1. **The van and lodger lines.** These seven lines are gated on story envelope_down alone, so they are now silent on the ask_refused path:
   - sylvia_rennison.s1.gossip.01 and sylvia_rennison.s1.gossip.02
   - kevin_needham.s1.gossip.01
   - terry_hodgson.s1.gossip.01
   - norman_dent.s1.gossip.02
   - karen_grummitt.s1.gossip.04
   - brenda_laverack.s1.gossip.03

   On that path the scenes say these things still happen.
   - Fix: add a story state to line-situations.json, for example `carbon_read_at_landing` ("the old firm's man read Monday's carbon and sent the van"). It is set when envelope_down is set, or on ask_refused when Ron hands the sheet over.
   - Gate the seven lines on that state instead of envelope_down.
   - "when" has no "or", so a separate state is the only clean way to cover both paths.

**New should-fixes:**
- **Ron's watch line.** s1.key_fact.ron_kirby.01 is now `until_day wed`, so it also plays on Tuesday night, when there is no ask. Use `"days": ["mon", "wed"], "until_week": 1` instead.
- **landing_name.yes.03's condition.** It still carries carbon_last_line_read and the "for" note "when he has opened the flap and read the carbon himself". The new words no longer depend on that. Either drop the "when" and update the "for", or leave it gated.

**Silencing check.** I listed every line gated on envelope_down, carry_by_ron, carry_by_go_between, carry_in_suit, carry_by_frank, fight_lee and julie_purse_taken, and checked each against the paths it should play on. Apart from the seven lines above:
- route.ron_kirby.03, ron_ask.yes.03 and landing_name.yes.04 are rightly silent after a no, because there is no Wednesday ask.
- s1.stf.carry.darren_milner.01 and the job1 kept_words are rightly limited to Frank's own carry.
- No other line was silenced wrongly.

## Second re-check (1 December 2026, same reviewer, uncommitted working tree on d4fce6da)

### Verdict: PASS, 0 must-fixes

I re-ran both checks on the working tree. validate_data passes 344 of 344. screen_stage1.py screens 2,347 lines with 0 fails. I read the diffs to frank.json and story.json line by line. They hold only the changes the reviews asked for, and every change is in the right field.

**The re-check's must-fix is mended.** line-situations.json now defines story state `carbon_at_landing`. It is set when the envelope reaches the man, and also when Ron walks Frank's no down. That matches scene 03's variant, "van and all". The seven van and lodger lines now gate on it instead of envelope_down:
- sylvia_rennison.s1.gossip.01 and .02
- kevin_needham.s1.gossip.01
- terry_hodgson.s1.gossip.01
- norman_dent.s1.gossip.02
- karen_grummitt.s1.gossip.04
- brenda_laverack.s1.gossip.03

I checked the state against every Monday-night path, and it matches the scenes:
- **Frank's carry, or another man's carry:** the man reads the sheet and the van leaves, so the state is set.
- **Ron walks the no down:** set.
- **Frank refuses the name, or brings the envelope empty:** the man never reads a sheet, so it is not set.
- **The ask passes unasked:** not set.

**What stays on envelope_down is right:**
- On the ask_refused path, envelope_down is never set, so these lines are correctly silent after a no, when there is no Wednesday ask: ron_ask.yes.03, landing_name.yes.04 and s1.route.ron_kirby.03.
- s1.stf.carry.darren_milner.01 and the five job1 lines in the Ledger also need carry_by_frank, so they play only on Frank's own carry.

**Should-fixes taken:**
- s1.key_fact.ron_kirby.01 is now `days mon, wed` with `until_week 1`. It plays on the two ask nights only, and the check reads its order correctly.
- landing_name.yes.03 has no "when". Its words, "Yes. From the office. Mickey's.", need no condition.

**One nit left:** landing_name.yes.03's "for" still reads "when he has opened the flap and read the carbon himself", which no longer limits anything. Change it to "the plain yes to 'Mickey's?'". It does not block.

**Still open, as the evidence file lists:**
- should-fix 5: check_wave2 does not yet check the "when" records inside ledger-texts.json and letters-and-print.json;
- the two act-template source notes.

Neither blocks.

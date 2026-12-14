# J21: the plans of C7b to C14, pre-read and mends proposed

Written 14 December 2026 by the Flash lane (job J21, slice 1; mended in slice 2 after Claude's check 1 and in
slice 3 after check 2), from a read of stage-1-build at commit 1d5e825b4
(the working copy starts from stage-1-build's head). Nothing in this file changes a plan, a part, data or a test.
Every mend is a proposal quoted against the words it replaces, with the file and the step. Every question is for
the advisor, with a recommendation marked. Only real problems are kept: no new features, no design decisions.

Sources read: the nine blocks C7b, C8, C8b, C9, C10, C11, C12, C13 and C14 in
production/lane/build-plan/STAGE-1-PROMPT.md (lines 394 to 465) and the route and step rules of headings 2 to 4;
COVERAGE-1.csv rows for those steps; the blueprint sections each block names (BLUEPRINT-01, 02, 03, 04, 05, 06,
07, 09, 12, foundation/FOUNDATION.md, questions/angles/RULES-R01-R23.md, TECH-PLAN.md); the story cards
production/lane/story/paper/SPINE-CARDS.md (S02, S03, S04, F1) and scene 02
production/lane/story/paper/scenes/02-the-ask-on-the-rank.md; data/verbs.json, data/police.json, data/tune.json,
data/fares.json, data/sounds.json, data/line-situations.json, data/light-weather.json, data/map.json,
data/vehicles.json, data/jobs/envelope_landing.json; test/oracles/A2/o3-town-goldens.mjs; src/game/law.js and
src/game/sim/; J08a's pre-check (origin/flash-lane/J08a lane/PRECHECK.md); J18's FIXES.md and R11's review for
the method. Slice 2 re-read BLUEPRINT-12 G18, BLUEPRINT-01 1.6.10, 1.6.6, 1.6.9 and FOUNDATION B.1's tool rows
in full for C11's Reads question. There are no test/oracles/<step> folders for C7b to C14 on this tree (test/oracles holds A1 to A6,
C5, C5b, C6, J14 and J16), so the pre-read is against the blocks, parts and data, as J18's was for B5 to B9.

## Counts

| Step | Problems | Mends proposed | Questions for the advisor | From J08a |
|---|---|---|---|---|
| C7b The rest of the Hook and its traffic | 3 | 1 | 2 | 0 |
| C8 Fares by landmark | 2 | 0 | 2 | 0 |
| C8b The radio set and the telephone | 2 | 0 | 2 | 0 |
| C9 The watch, the clocks and dusk | 2 | 1 | 1 | 0 |
| C10 Ron's ask | 2 | 0 | 2 | 0 |
| C11 The coat and the drawer | 1 | 0 | 1 | 0 |
| C12 One owner per fact | 2 | 1 | 1 | 0 |
| C13 The constable | 1 | 0 | 1 | 0 |
| C14 Chase and search | 2 | 1 | 1 | 0 |
| All nine | 17 | 4 | 13 | 0 |

One rule: each numbered problem is counted once, as a mend when its answer is exact replacement text or a named
test or data change, and as a question when it needs the advisor's decision. In every row mends plus questions
equal problems. Two notes from slice 1 (C11's Routes "all" and C13's FIT-G5 "either clock") were dropped after
check 1 and are not counted; the C11 note is gone and the C13 note is kept as a NOTE. J08a's pre-check covered
C6, C7 and B1 to B9 only, so no item here comes from it.

---

## C7b The rest of the Hook and its traffic

The block: STAGE-1-PROMPT heading 5, "C7b The rest of the Hook and its traffic" (line 394); share 1.7; 0.9 to 1.4
h; first, Fable. Builds 4.1.2 4.1.3 GD-01 FIT-G1 4.2.2 4.3.6 4.5.1 1.2.5. Reads 4.1.1 4.1.5 4.2.1; data/map.json,
vehicles.json. Proves S02's way to the chapel. Finish: "the way from the office to the chapel driven among
traffic; the travel time across the map as GD-01 sets it; other drivers always brake for people." Routes H P S.
All nine Builds ids are in COVERAGE-1.csv with built_in_step C7b; data/map.json and data/vehicles.json exist.

### 1. The Finish names GD-01's standard, but GD-01 is pending and its own standard is provisional

**Problem.** C7b's Finish says "the travel time across the map as GD-01 sets it", yet GD-01 is a pending part
whose standard says in its own words that its bands are provisional and to be replaced; an oracle written from the
block cannot know which figure is the bar.

**Evidence.** BLUEPRINT-04-place.md, GD-01 "Travel time across the playable map":
"Provisional bands until measured: the Hook is crossed end to end (ferry landing to the north road) on foot
in 3 to 5 real minutes and by car in 60 to 100 s" and "Standard: Provisional bands until measured: on foot 3 to 5
real minutes, by car 60 to 100 s; to be replaced by the reference games' town crossings"; its Status line reads
"pending". The same part's "Map file (24 Nov)" line says map.json gives the crossings as 548 m by road and 475 m on
foot, "the G1 figures, not yet recomputed from the drawn graph".

**Mend, in STAGE-1-PROMPT C7b Finish,** replace:

> the travel time across the map as GD-01 sets it;

with:

> the crossings timed against GD-01's provisional bands (ferry landing to the north road: 60 to 100 s by car, 3 to
> 5 real minutes on foot, BLUEPRINT-04 GD-01);

**Why.** The number floors in heading 3 bind a step to the part's standard; GD-01's status is pending and its
standard calls its bands provisional until measured, so the oracle must name the provisional bands it reads and
treat them as provisional, not as settled.

### 2. The drawn map lengths disagree with G1's figures and the blueprint leaves the winner unwritten (question for the advisor)

**Problem.** C7b builds FIT-G1 (road plan in metres) and GD-01 (crossings) on a map whose drawn lengths differ
from the blueprint's own G1 figures, and the part says which wins is a gap. A builder or oracle has no row to
say whether 548 m, 540 m or map.json's drawn lengths are the check.

**Evidence.** BLUEPRINT-04-place.md 4.1.2: "Its drawn lengths differ a little from G1's: quay road 540, North Road
333.5 (G1 338), Basin Road 352.3 (G1 353), the yards' lane 65.8 (G1 63), the ginnel 342.9 (G1 345), the two
warehouse cuts 72.9 and 55.7 (G1 50 each, approximate); ... Which figures win where they differ is a gap." FIT-G1
still states "north road 338 m", "yards' lane 63 m", "terraces' ginnel 345 m", "two warehouse cuts of 50 m" and
"Crossings 548 m by road, 475 m on foot"; GD-01 repeats "map.json gives the crossings as 548 m by road and 475 m
on foot, the G1 figures, not yet recomputed from the drawn graph".

**Question for the advisor (recommended option first).** Which lengths bind at C7b?
- Recommended: data/map.json's drawn graph wins (numbers only in data files, one owner per fact); at C7b the road
  and foot crossing lengths are measured from map.json's roads and recorded there, and FIT-G1's Standard reads
  those rows. The provisional bands (60 to 100 s, 3 to 5 real minutes) stay as the check. In STAGE-1-PROMPT C7b
  Reads, after "data/map.json, vehicles.json", add "data/map.json's road graph (crossing lengths recomputed from
  it at C7b)". In BLUEPRINT-04 GD-01's Map file line, replace "the G1 figures, not yet recomputed from the drawn
  graph; the part stays pending on the reference games' crossings" with "recomputed from the drawn graph at C7b
  and recorded in map.json; the part stays pending on the reference games' crossings".
- Alternative: G1's figures stay written and the drawn map is redrawn to them, which changes map.json and C5b's
  built streets.

### 3. The blocked_street lines 1.2.5's stage-1 Detail requires have no home in the data (question for the advisor)

**Problem.** C7b builds 1.2.5, whose stage-1 Detail promotes horns and shouts at a blocked street and requires a
new line-situation key 'blocked_street' with at least 6 lines per speaker kind; the tree's line data has no such
key, and the block's Reads does not name the line data.

**Evidence.** BLUEPRINT-01-hands.md 1.2.5, Detail (STAGE 1): "from 6 s after the first hoot the driver or a
passer-by shouts a line from a new situation key 'blocked_street' (line-situations.json; at least 6 lines per
speaker kind, 3.6.4's count)". data/line-situations.json holds 100 situation rows and none is 'blocked_street'
(grep over data/ and production/lane/blueprint/data/ finds no 'blocked_street'); the Detail's own stage line says
"Stage 1 (S07 day shift, with 1.2.11)", while C7b's Builds names 1.2.5 without 1.2.11.

**Question for the advisor (recommended option first).** Who supplies the 'blocked_street' lines, and at which
step are they checked?
- Recommended: they are builder-owed colour under the rules for missing functional lines (heading 3: at most
  seven words each, content rule, into data/lines/builder-owed.json, or into data/line-situations.json under the
  key 'blocked_street'), 6 lines per speaker kind; the hoot-and-shout check stays with the step that builds
  1.2.11 (S07), and C7b only carries the braking Finish ("other drivers always brake for people"). Add
  "data/line-situations.json" to C7b Reads for the key's lookup. In STAGE-1-PROMPT C7b Finish no text changes.
- Alternative: the story lane writes the lines before S07, and C10/C11/C13's driver runs wait on them.

---

## C8 Fares by landmark

The block: STAGE-1-PROMPT heading 5, "C8 Fares by landmark" (line 402); share 2.0; 1.2 to 1.8 h; first, Fable.
Builds 1.2.7 GV-03 CS-32 1.6.3 2.7.1 2.7.2 2.7.7 FIT-G8 3.2.2 3.4.1 FIT-G7 5.8.3 6.2.4 6.9 RT2-20 D26 INV-02 INV-06
INV-12 G20 R10 data/paper-map.svg verb:horn verb:take verb:give verb:buy DRV-REP. Reads 1.2.1 3.4.3 6.2.1;
data/fares.json, places.json. Proves: S02's fare. Finish: "the fare taken by landmark, driven, paid and booked;
money changes only by recorded flows, each with a source deed; the Money page says it in words (6.2.4). The money
invariant counts from here." Routes H P S R. Records: cash as a thing and money flows (R10); save bump. All ids
resolve in COVERAGE-1.csv at C8; data/fares.json, data/places.json and production/lane/blueprint/data/paper-map.svg
exist (data/paper-map.svg is to be copied at C8, as its row says).

### 1. The fare band of £2.50 to £3.50 cannot be reached from the tariff written in the same part and in fares.json

**Problem.** 3.4.1's Standard and 2.7.1 give a fare as £2.50 to £3.50, while 3.4.1's own follow-up and
fares.json's pay rule give the price as the tariff 60p plus 80p a mile; on the Hook's 548 m road crossing no ride
at that tariff reaches £2.50, so the money invariant and the fare check would contradict each other.

**Evidence.** BLUEPRINT-03-story.md 3.4.1: "A fare lasts 1 to 2 real minutes and pays 2.50 to 3.50 pounds (his
ruling of 24 Nov, R11, replacing the old 80p plus distance) at the real late-1991 tariff outside London, about 60p
plus 80p a mile". Its follow-up: "a fare's price is the board's, by the ride's miles at the tariff (fares.json)".
data/fares.json rules.pay: "60p flag fall plus 80p a mile, a quarter more after 22:00 and on Sunday" and the rides
carry no price field (keys are id, n, from, to, wrinkle, when, lines, src, line_slots, scene_ride, fitted_from,
lines_src). map.json's road crossing is 548 m (GD-01): 0.34 mile at 80p is 27p, plus 60p is 87p. S02's and S04's
scene money (£2.80 in S04: "A fare (£2.80 from his own pocket)") sits in the
£2.50 to £3.50 band, not the tariff.

**Question for the advisor (recommended option first).** The prompt's order of authority (STAGE-1-PROMPT heading 3,
"Order of authority") puts his rulings in RULINGS.md above the blueprint chapters and data files, and RULINGS.md's
line of 24 Nov carries both "few fares (£2.50-3.50, ≥7 in week one" and "372: the late-1991 tariff outside London,
about 60p plus 80p a mile"). So the band £2.50 to £3.50 binds. The question is how data/fares.json carries it,
since its rules.pay as written yields 87p on the 548 m Hook crossing.
- Recommended: the band £2.50 to £3.50 binds, as his ruling of 24 Nov says; BLUEPRINT-03 3.4.1's Standard and
  BLUEPRINT-02 2.7.1 keep it as written, and data/fares.json's rules.pay is changed to carry the band so every
  ride prices inside it (the advisor names the exact pay rule for fares.json; the tariff line 60p plus 80p a mile
  is kept only if the advisor's rule keeps the prices inside the band).
- Alternative (needs his yes): the tariff line in data/fares.json binds and the band £2.50 to £3.50 is replaced by
  the band the tariff gives on the Hook's routes, recorded in fares.json; his yes is needed because the band was
  his pick in his ruling of 24 Nov.

### 2. C8 proves "S02's fare", but S02 has no fare; no stage-1 step names a fare story (question for the advisor)

**Problem.** The block's Proves line names S02's fare, but the story card S02 is the ask on the rank, a talk scene
with no fare driven or taken. The stage's 15 stories are S01 to S09 and N01 to N06 (STAGE-1-PROMPT heading 1;
BLUEPRINT-03 3.1.7's span), and the deed card F1 (Real ones) shows a fare, but F1 appears in no step's Builds or
Proves in the prompt (grep over STAGE-1-PROMPT's step blocks finds no F1 in any Builds or Proves line), so F1's
place in the build is unverified.

**Evidence.** SPINE-CARDS.md S02 "The ask and the want": "Shape card: opening an ask; turn a want said aloud;
ending a choice; action talk; place the rank in the rain; company Ron, Darren" and "The aim it sets or serves:
Ron: ... Carry it (in the coat or the suit), tell Ron no and end the arrangement ..., or open it: a carbon of the
night's fares." Scene 02 confirms: Pauline's radio call is to "Car one, Terry. Boarding house for the cold-store
road, twenty-one forty. Two minutes. Real ones." (driven by Terry, not Frank), and no fare is taken. F1
(SPINE-CARDS.md lines 47 to 59): "He takes car two off Ron, reaches Julie's step in under two minutes on an open
channel ... The first line in the day book is a fare he drove: 9.16, the rows to the landing, 80p." The 80p
contradicts 3.4.1 ("pays 2.50 to 3.50 pounds (his ruling of 24 Nov, R11, replacing the old 80p plus distance)").
SPINE-CARDS.md line 15 says F1 plays inside S01 ("Four play inside another card (F1 in S01 ...)"), and
COVERAGE-1.csv row S02 has proved_by S02, oracle folder test/oracles/C9/.

**Question for the advisor (recommended option first).** Which of the stage-1 stories (S01 to S09, N01 to N06)
proves C8's fare, and what happens to the 80p line in the fare card? F1 (Real ones) is flagged unverified: it is
the only stage-1 card that shows a fare taken, but no step's Builds or Proves names F1, so the lane makes no
claim that F1 is built at C8 or that C8's Proves line should name it.
- Recommended: the advisor names the stage-1 story that drives, pays and books the fare, and STAGE-1-PROMPT C8's
  "Proves: S02's fare." is replaced by that story's fare; the lane proposes no story name until he picks one.
- Alternative: C8's Proves line drops the story and C8 proves only the fare mechanics (by landmark, driven, paid
  and booked) until the story lane and the advisor tie a stage-1 story to it.

---

## C8b The radio set and the telephone

The block: STAGE-1-PROMPT heading 5, "C8b The radio set and the telephone" (line 410); share 1.2; 0.7 to 1.0 h;
volume, Fable or Opus. Builds 3.4.3 INV-13 SND-PHONE SND-29. Reads 3.4.1 5.5.7; data/sounds.json. Proves S02's
radio calls. Finish: "each call opens with squelch on a band-limited voice; reception worsens where the data
marks; the hiss stops with the set off; the telephone's voice heard at a booking." Routes H P S. All Builds ids
resolve (SND-PHONE and SND-29 are added-after-STAGES rows at C8b; sounds.json holds radio_two_way_voice for SND-29
and phone_voice with coverage_id SND-PHONE).

### 1. C8b builds at stage 1 what blueprint 3.4.3 marks stage 2 (question for the advisor)

**Problem.** The block builds 3.4.3 and its Finish checks radio sets as things (hiss stops with the set off),
reception by place and the telephone's voice, but 3.4.3's own follow-up states that the radio sets as things and
traffic rules (1) to (3) are stage 2; at stage 1 only Pauline's radio calls and landmark directions are in scope.

**Evidence.** BLUEPRINT-03-story.md 3.4.3: "Follow-up (item 10b, 1 Dec 2026), radio traffic as sound and sets as
things ... (1) Every set is a thing with an owner and a place (G13) and, while on, a noise source ... (2) A firm's
sets hear only its own channel ... (3) Another channel needs another set ... Stage 2 (S15, S20) for (1) to (3);
stage 3 (S25) for (4)". The block's Finish: "each call opens with squelch on a band-limited voice; reception
worsens where the data marks; the hiss stops with the set off; the telephone's voice heard at a booking." data/
sounds.json holds the two sound rows (radio_two_way_voice, src "SND-29; 3.4.3; his decision of 2 Dec 17:44;
BUILD-METHOD C8b"; phone_voice, src "SND-30; 3.4.3; ... BUILD-METHOD C8b") but the build rules say a stage-1 step
builds the blueprint's light browser form of its parts, not a later stage's rules.

**Question for the advisor (recommended option first).** Is C8b's scope the two sound records and their filter
only, or the blueprint's stage-2 set-as-thing rules?
- Recommended: C8b builds the sound only: SND-29 and SND-PHONE's band-limited voice with squelch, the reception
  worsening marked by the sound's own place data, and the sound stopping when the set is off in the S02 radio
  calls; the set-as-thing, channels, false-booking and listening rules (3.4.3 (1) to (3)) stay stage 2. Add to
  BLUEPRINT-03 3.4.3's follow-up sentence, after "Stage 2 (S15, S20) for (1) to (3); stage 3 (S25) for (4)", the
  words "; in stage 1 the sound rows SND-29 and SND-PHONE alone (band-limited voice, squelch, place reception,
  C8b)". The Finish's "the hiss stops with the set off" is read as the sound voice stopping when the radio is
  switched off at the counter or in a cab, which exists from C8b's own sound state.
- Alternative: the block's Builds drops "3.4.3" and names SND-PHONE and SND-29 only, and C8b's Proves reads
  "S02's radio calls as sound".

### 2. "The telephone's voice heard at a booking" depends on a booking system no earlier step builds (question for the advisor)

**Problem.** C8b's Finish requires the telephone's voice heard at a booking, but the booking-by-telephone act for
the rival firm and the phone channel are written in 3.4.3's follow-up and 2.15.3, which is stage 2; no step up to
C8b builds a booking that rings a telephone with a voice.

**Evidence.** BLUEPRINT-03 3.4.3 follow-up (2) and (3) (telephone bookings, controller, other firm, all stage 2)
and its stage line "Stage 2 (S15, S20) for (1) to (3)". The block C8b's Reads names only 3.4.1 and 5.5.7 and
data/sounds.json; data/sounds.json's phone_voice row ("telephone voice: the band-limited line (SND-PHONE)") is a
voice filter with no phone source row for a booking. The nearest built telephone act is S04's morning at the
office counter (C11), not a booking call.

**Question for the advisor (recommended option first).** Where is the telephone voice's booking heard?
- Recommended: cut "the telephone's voice heard at a booking" from C8b's Finish and place it at the step that
  builds telephone bookings (stage 2), leaving C8b's Finish: "each call opens with squelch on a band-limited
  voice; reception worsens where the data marks; the hiss stops with the set off." The SND-PHONE sound row stays
  built and tested at C8b through the filter's own golden (bandpass 300 to 3400 Hz).
- Alternative: name the booking in the S02/S04 scenes as the proof and move SND-PHONE's check there, which needs
  the advisor to say which scene rings a telephone.

---

## C9 The watch, the clocks and dusk

The block: STAGE-1-PROMPT heading 5, "C9 The watch, the clocks and dusk" (line 418); share 1.2; 0.7 to 1.0 h;
volume, Fable or Opus. Builds S02 4.7 6.1.5 INV-29. Reads 7.13 CLK-06 5.4.1. Proves S02 whole. Finish: "S02 whole
twice; the watch and every clock agree with the game clock; dusk falls at its data hour; no greeting names the
wrong time of day." Routes H P S R. All Builds ids resolve at C9.

### 1. C9 proves S02 whole before the parts S02 needs are built at C10 and C11 (question for the advisor)

**Problem.** S02 whole cannot pass at C9: the ask's three answers are coat/carry (C11's parts and verbs) and the
envelope and its carbon (C11's things with owners, L2/G13, and C10's L7 story law), and 2.9.1's ask schedule is
built at C10. Moving the proof of a story is a plan decision, so this is a question for the advisor; the lane
proposes no replacement Finish text for STAGE-1-PROMPT.

**Evidence.** SPINE-CARDS.md S02: "Carry it (in the coat or the suit), tell Ron no and end the arrangement (he
asks if that is what Frank wants, and only a plain yes ends it), or open it: a carbon of the night's fares."
COVERAGE-1.csv: verb:coat built_in_step C11; verb:carry C11; L2 (things with owners, G13) C11; L7 (story law)
C10; 2.9.1 C10; S02 built_in_step C9. The block C10 Finish already carries the ask's answers ("yes, no and away
each leave a state the world keeps; a decision is asked twice") and C11 Finish "S04 whole on each answer twice;
the coat, the drawer and the two things each in one place with an owner, moved only by a seen act".

**Question for the advisor (recommended option first).** Where is S02 whole proved?
- Recommended: S02 whole moves to C11 by name, alongside S04 whole in C11's Proves and Finish; C9's Proves and
  Finish name only the watch, the clocks, dusk and the greeting lines, with no whole-story claim.
- Alternative: C9 keeps S02 whole and the coat and carry parts (C10's L7 and 2.9.1, C11's G13, verb:coat and
  verb:carry) move earlier, before C9.

### 2. Blueprint 4.7 says the dark part is about 28 minutes of the 48-minute day; the data row says 29.3

**Problem.** Blueprint 4.7's How it works states the dark part as about 28 minutes of the 48-minute day, while
the tuning row that holds the number says 29.3 and notes it rounded to 28 before; an oracle for "dusk falls at its
data hour" reading 4.7 or tune.json would get two different figures.

**Evidence.** BLUEPRINT-04-place.md 4.7: "Under the 24 Nov clock a game day is 48 real minutes (120 real seconds
a game hour) and the dark part about 28 of them (recomputed for the 48-minute day, his ruling of 24 Nov)."
data/tune.json numbers: key "clock.dark_real_min_per_day", value 29.3, unit "min", src "4.7; CLK-05", note
"light-weather.json mean on the 120 s clock (rounded 28 before)."

**Mend, in BLUEPRINT-04-place.md 4.7 How it works,** replace:

> and the dark part about 28 of them (recomputed for the 48-minute day, his ruling of 24 Nov)

with:

> and the dark part about 29.3 of them (data/tune.json clock.dark_real_min_per_day, the light-weather.json mean
> on the 120 s clock; the earlier rounded figure was 28; his ruling of 24 Nov)

**Why.** Numbers live only in data files with one owner; tune.json's 29.3 is the row C9's dusk check reads, and
the blueprint text is the derived copy that must agree with it.

---

## C10 Ron's ask

The block: STAGE-1-PROMPT heading 5, "C10 Ron's ask" (line 426); share 1.7; 0.9 to 1.4 h; first, Fable. Builds L7
1.2.8 1.7.1 1.7.4 2.9.1 3.5.6 3.5.7 GD-08 3.6.5 7.11 G10 G22 R17 verb:wait verb:order 3.1.7. Reads 3.6.6 3.6.7;
data/jobs/envelope_landing.json. Proves S04's ask. Finish: "Ron's ask reaches Frank on the first night; yes, no
and away each leave a state the world keeps; a decision is asked twice; the wait key passes time and stops at
any card's window." Routes all. All Builds ids resolve at C10; data/jobs/envelope_landing.json exists.

### 1. 2.9.1 says its data is still to be made, but the ask data is already in envelope_landing.json (question for the advisor)

**Problem.** C10 builds 2.9.1, whose Data line says the data sweep needs a scenes file "still to be made from the
story on paper; exact values pending it"; no data/scenes folder exists on this tree, while the ask's schedule
and window are already rows in data/jobs/envelope_landing.json. A builder reading 2.9.1 has no home named for the
nights-one-three-five-seven schedule an oracle must read. Whether the scenes file (data file 18) is still owed
or may be dropped is a design decision for the advisor.

**Evidence.** BLUEPRINT-02-town.md 2.9.1: "Data (run 5): the data sweep (class B) needs the scenes file (data
file 18), still to be made from the story on paper; exact values pending it." data/ (and
production/lane/blueprint/data/) has no scenes folder (jobs/, lines/, people/, side-stories/ only);
data/jobs/envelope_landing.json has "when": "night one after 22:00, Ron at the office door; then nights 1, 3, 5
and 7 of Act I", "window": ["22:00", "01:00"] and the step "searched" with "the ask goes on as a state". S02
"the ask and the want" holds Ron's ask on the rank in its aim: "Carry it (in the coat or the suit), tell Ron no
and end the arrangement ..., or open it: a carbon of the night's fares." S03 is the envelope at the landing, a
different card.

**Question for the advisor (recommended option first).** Is the scenes file (data file 18) still owed, or does
the ask read from the data job and S02's card on paper?
- Recommended: the ask schedule's home is data/jobs/envelope_landing.json, and its scene wording is S02's card
  on paper (production/lane/story/paper/SPINE-CARDS.md, "The ask and the want"); the scenes file (data file 18)
  is not needed for 2.9.1. If approved, in BLUEPRINT-02-town.md 2.9.1 Data line replace "Data (run 5): the data
  sweep (class B) needs the scenes file (data file 18), still to be made from the story on paper; exact values
  pending it." with "Data: the ask row is data/jobs/envelope_landing.json (when: \"night one after 22:00 ... then
  nights 1, 3, 5 and 7 of Act I\"; window 22:00 to 01:00; the searched step keeps the ask as a state); the scene
  wording is S02's card on paper (production/lane/story/paper/SPINE-CARDS.md)."
- Alternative: the scenes file (data file 18) stays owed, and the story lane makes it from the story on paper
  before C10's oracle is written.

### 2. C10 builds all of 3.1.7, whose standard is the whole card-pool lint, while the pool's cards are still owed (question for the advisor)

**Problem.** The block names 3.1.7 among Builds, and its Standard is a card-pool lint over every card in the pool
and two paper playthroughs; at C10 only the stage-1 cards can be checked and the lane's remaining cards still
lack the Routes and Second fallback fields the lint fails on, so the check as written cannot pass at C10.

**Evidence.** BLUEPRINT-03-story.md 3.1.7: "Standard: every card names Routes and a Second fallback; no card
waits on a person who cannot come; ... the PT and N playthroughs on paper run without a break
(story-engine/PLAYTHROUGHS-2026-12.md). Test: S: a card-pool lint (no Condition names a card except as 'played
or ...')" and "Stage: each rule with the cards it touches (STAGES.csv); the card format, the director's order,
rules 3 to 5 and 14 from stage 1." Its follow-up (story rounds 2 and 3): "the lane's cards, S21b and S34b
included, still owe rule 1's Routes and Second fallback fields ... owed by the story lane before stage 3's card
pool is built, and the card-pool lint fails a card without them." C10's Finish names only Ron's ask, the answer
states, the twice-asked decision and the wait key.

**Question for the advisor (recommended option first).** What does C10's 3.1.7 check at stage 1?
- Recommended: the stage-1 slice of 3.1.7 only: the card format, the director's order and rules 3 to 5 and 14,
  checked over the cards built so far in the stage and the envelope job; the whole-pool Routes/Second fallback
  lint waits for the story lane's fields, as 3.1.7's own follow-up says. Add to the C10 block after "3.1.7":
  "(stage 1 rules 3 to 5 and 14 over the cards built so far in the stage only; the whole card-pool lint waits on
  the story lane's Routes and Second fallback fields)". In BLUEPRINT-03 3.1.7's Standard, after "every card names
  Routes and a Second fallback", add "for the cards built so far in the stage".
- Alternative: C10 drops 3.1.7 from Builds and the card pool is first checked at D1 (the guards over every story).

---

## C11 The coat and the drawer

The block: STAGE-1-PROMPT heading 5, "C11 The coat and the drawer" (line 434); share 1.7; 0.9 to 1.4 h; first,
Fable. Builds S04 L2 1.1.4 CS-16 1.4.4 1.6.6 1.6.9 1.6.10 INV-27 G11 G13 verb:put verb:carry verb:coat G18. Reads
FOUNDATION B.1; 2.9.1 3.5.7; data/tools/. Proves S04 whole. Finish: "S04 whole on each answer twice; the coat,
the drawer and the two things each in one place with an owner, moved only by a seen act." Routes all. Records:
things with owners (G13); save bump. All Builds ids resolve at C11; FOUNDATION B.1 "Objects with owners and facts
(G13)" exists; 2.9.1 is built at C10 and read here.

### 1. C11 Reads "data/tools/", which is the data build scripts, not a data record home (question for the advisor)

**Problem.** C11's Reads names "data/tools/", but on this tree data/tools/ holds the Python data-building scripts
(build_map.py, check_map.py, make_schemas.py, render_map.py, render_paper_map.py, validate_data.py) and no game
data record; a builder reading it finds no tools-as-things data, and the blueprint's own data folder
production/lane/blueprint/data/tools/ is the same set of scripts. COVERAGE-1.csv row data/tools/ also calls it a
data file built at A3: "the generators and checkers: check_map 187 checks, validate_data 338 checks; Complete".

**Evidence.** ls data/tools: build_map.py, check_map.py, make_schemas.py, render_map.py, render_paper_map.py,
validate_data.py (and production/lane/blueprint/data/tools/ the same). C11's G18 and 1.6.10 were read in full
for this check (BLUEPRINT-12 G18 "Fire as one spreading, witnessed, investigated deed"; BLUEPRINT-01 1.6.10
"Frank's wardrobe"): neither names data/tools/. G18 names data/tune.json (fire.ignition) and map.json fields, and
1.6.10's Data line sends its figures to the economy job (ECONOMY-DESIGN-2026-11-26.md); the tool kinds C11's
parts touch (crowbar, torch) are rows in FOUNDATION B.1's kinds table with prices cited to PRICES-WAGES and
FIT-G8 ("a crowbar £6; a torch £4; ... a second-hand coat £15"), not scripts.

**Question for the advisor (recommended option first).** What did "data/tools/" in C11's Reads mean?
- Recommended: drop it; the tool kinds are FOUNDATION B.1 rows and FIT-G8 prices in data/tune.json, and G18 reads
  data/tune.json and data/map.json fields; C11 Reads already reaches FIT-G8 through the places and tune data. In
  STAGE-1-PROMPT C11 Reads, replace "FOUNDATION B.1; 2.9.1 3.5.7; data/tools/." with "FOUNDATION B.1; 2.9.1
  3.5.7; data/tune.json, data/places.json, data/map.json."
- Alternative: the advisor names the missing tools data file to be made (a tools row in FOUNDATION B.1), and C11
  or the data sweep builds it before C11's oracle.

---

## C12 One owner per fact

The block: STAGE-1-PROMPT heading 5, "C12 One owner per fact" (line 442); share 1.2; 0.7 to 1.0 h; volume, Fable
or Opus. Builds 9.3 TP-02.3 TP-02.R R15. Reads TECH-PLAN 2; build/CODEBASE-MAP.md. Proves: no story. Finish: "the
bridge names the one owner of each fact; the double police owner gone; the goldens unchanged; the same week
twice." Routes: none. All Builds ids resolve at C12 (R15 is a candidate rule row in COVERAGE-1.csv; TP-02.3 and
TP-02.R are tech plan items).

### 1. C12 cannot run 9.3's standard inside the tree: the C# Core's harnesses are not there, and the goldens check is A2's oracle

**Problem.** C12 builds 9.3, whose Standard names CoreTests, Soak, SaveChaos, PerceptionGolden and StrangerTest
and "the port matches the C# goldens"; none of those harnesses exists as a runnable file in this tree (there are
no .cs files), and 9.3's own Status is machinery with no coverage row. The only runnable golden check is A2's
oracle test/oracles/A2/o3-town-goldens.mjs, which needs /home/claude/ready-start and files kept outside a sparse
copy. As written, C12's Finish "the goldens unchanged" has no check named in its Builds.

**Evidence.** BLUEPRINT-09-machinery.md 9.3: "Standard: The port matches the C# goldens; 102,949 browser rows
matched (19 Nov); town simulation frozen until C#'s replaces the prototype's Test: CoreTests, Soak, SaveChaos,
PerceptionGolden, StrangerTest; goldens identical" and "Status: machinery. Coverage row: none (group 9 is not met
by the player)." No *.cs file in the tree (find); test/oracles/A2/o3-town-goldens.mjs: "each file below is byte for
byte as at the opening: ... the C# golden table (ue-probe/perception-golden/) ... and the compiled town kept for
the ready-made start (harness/ready-start/one-sim.wasm)" and it runs tools/lane/one-sim/wasm/checks.mjs with
--bridge-only against the C# table. build/STATE.json records that O3 needs ue-probe/perception-golden and
production/specs outside the builder's sparse copy (passed in a scratch tree).

**Mend, in STAGE-1-PROMPT C12 Finish,** replace:

> the bridge names the one owner of each fact; the double police owner gone; the goldens unchanged; the same week
> twice.

with:

> the bridge names the one owner of each fact; the double police owner gone; the goldens unchanged (rerun A2's O3
> test/oracles/A2/o3-town-goldens.mjs, run by the verifier in its scratch tree, which holds the town's files and
> the C# table byte for byte and runs one-sim's own checks against the C# rows); the same week twice.

and in C12 Reads, after "build/CODEBASE-MAP.md", add "src/game/sim/". A2's O3 test is not added to the builder's
Reads; as build/STATE.json records, it needs files kept outside the builder's sparse copy, so the verifier runs it
in its scratch tree.

**Why.** C12 edits the bridge (src/game/sim/one-sim-bridge.mjs's ownership lines), so the regression that proves
the town and its goldens untouched is A2-O3; 9.3's C#-Core harnesses belong to the C#/Unreal port, not the
browser build, and no step may assume a harness the tree does not hold.

### 2. R15's clash check has no data home to read at C12 (question for the advisor)

**Problem.** C12 builds R15 ("a data check catches every beat and routine clash before a week is built"), but
the beat rows it would check are the story cards, which live on paper in production/lane/story/paper/, while
only data/routines.json and data/jobs/*.json are data records; an oracle cannot run "every beat and routine
clash" against a paper card pool at C12.

**Evidence.** questions/angles/RULES-R01-R23.md R15: "a data check catches every beat and routine clash before a
week is built." COVERAGE-1.csv row R15: proved_by S01, driver "none at C12 (two seeds); played by test/drivers/
S01/ from that story's steps", note "One order when claims collide". data/ has routines.json, jobs/ and
line-situations.json; there is no scenes or cards data file (the C10 work above names the same gap for 2.9.1).
STAGE-1-PROMPT heading 5 C12 Proves: "no story".

**Question for the advisor (recommended option first).** What does R15's data check read at C12?
- Recommended: at C12 the data check reads what is data now: data/routines.json against the job windows in
  data/jobs/*.json (window and when rows, e.g. envelope_landing.json's 22:00 to 01:00) for clashes, and the
  whole beat-versus-routine check lands when the cards become a data file (stage 2/3, or the story lane's card
  pool). In STAGE-1-PROMPT C12 Finish, after "the same week twice", add "R15's clash check over the data rows now
  in the tree (routines against job windows); the card-pool checks come with the cards' data home". In R15's
  text, after "a data check catches every beat and routine clash before a week is built", add "over the rows in
  data/ (routines, jobs and their windows); cards are checked when they are rows".
- Alternative: the story lane exports the cards built so far in the stage to a data file before C12, and C12's
  check reads it; that adds a data export to C12's Reads and the advisor names its shape.

---

## C13 The constable

The block: STAGE-1-PROMPT heading 5, "C13 The constable" (line 450); share 2.0; 1.2 to 1.8 h; first, Fable.
Builds 2.6.1 2.6.2 FIT-G5 INV-04 G03 G15 G16 R13 verb:manners. Reads G12 2.2.3 R01; data/police.json. Proves:
N05 branch 1. Finish: "the constable walks his beat by routine, challenges on what he saw and weighs the claim;
Frank is searched and loses the envelope; a lead opens." Routes: all. All Builds ids resolve at C13;
data/police.json holds beat_constable, shift_roster, search_rules, custody and memory_and_description.

### 1. FIT-G5's Mickey's-door gap fails the 120 s second-constable check by 2 s unless a sight rule is chosen (question for the advisor)

**Problem.** C13 builds FIT-G5, whose beat check (Mickey's door in sight at least every 4 real minutes, i.e.
240 s, the yards' lane and the landing every 7.5; with the street on edge a second constable walks half a cycle
behind and the gaps become 2 and 4 minutes, i.e. 120 s and 240 s) has an open point in data/police.json: at 6 m
the gap at Mickey's door is 122 s, which passes the 240 s single-constable check but fails the 120 s
second-constable check by 2 s; the door passes the 120 s line only with a chosen sight rule of 10 m. An oracle
cannot fix the sight distance on its own.

**Evidence.** data/police.json open_points[0]: "FIT-G5 on edge for Mickey's door passes only with a chosen sight
rule: the door counts as in sight within 10 m of Quay Street's foot on the quay road. With 6 m the gap is 122 s
against 120. The numbers are in sight_checks." BLUEPRINT-02-town.md FIT-G5: "Mickey's door is in his sight at
least every 4 real minutes, the yards' lane and the landing every 7.5; with the street on edge a second constable
walks half a cycle behind and the gaps become 2 and 4."

**Question for the advisor (recommended option first).** Does the 10 m sight rule become the chosen value?
- Recommended: yes: record "door_in_sight_m": 10 in data/police.json beat_constable (moving the open point to a
  chosen row with its note), because 10 m is the sight distance at which the 120 s second-constable check passes
  (at 6 m the gap is 122 s); the single-constable 240 s check passes at either 6 m or 10 m. The oracle reads the
  row and checks every gap against 240 s for the single constable and 120 s with the second constable.
- Alternative: keep 6 m and accept that Mickey's door's gap of 122 s fails the 120 s second-constable check
  (the beat line becomes "at least every 125 s" for that door), which changes FIT-G5's wording and is the
  advisor's call.

NOTE (not a problem; dropped after check 1): FIT-G5 says the beat cycle is "about 7 real minutes" whichever of
the two clocks is used. STAGE-1-PROMPT heading 3 says a stale clock figure of 60 or 45 seconds a game hour reads
120 with no decision line, so the phrase does not block the oracle; the 7-minute cycle is consistent with the
120 s hour in data (a night of 960 real seconds is "about 2.3 beat cycles of 7 real minutes", data/police.json
open_points).
No problem kept.

---

## C14 Chase and search

The block: STAGE-1-PROMPT heading 5, "C14 Chase and search" (line 458); share 1.7; 0.9 to 1.4 h; first, Fable.
Builds 1.5.1 1.5.2 1.5.4 RT2-22 FIT-F03 DP5-C01 DP5-C02 DP5-C03 D22 verb:flee verb:chase verb:yield. Reads 2.6.1
2.6.2; data/police.json, tune.json. Proves: N05 branch 2. Finish: "Frank runs and is caught; the constable keeps to
the street graph at his own pace and searches where he last saw Frank; control back within 2 real minutes."
Routes: all. All Builds ids resolve at C14; data/police.json holds chase and search_rules.

### 1. "Control back within 2 real minutes" names no part; the only under-2-minute row is custody

**Problem.** C14's Finish asks for "control back within 2 real minutes" after "Frank runs and is caught", but no
part says control is taken away in a chase or search (1.5.1, 1.5.4 and DP5-C01: there is no timer; the chase and
search run live). The only data row with an under-2-real-minute figure is custody: data/police.json custody says
the hours pass as skipped time, "under 2 real minutes of play", with play_real_s_at_most 120. The search after a
lost chase is a different measure, 30 to 120 real s (search_rules.after_a_lost_chase, DP5-C03), and RT2-22 says a
caught man with nothing found is not arrested, so "control back" cannot be read as the search ending. Where the
catch ends with nothing found and no cause beyond running, RT2-22 makes it no arrest (name taken and a word), so
there is no custody in that case either and the Finish's "control back" phrase covers a case no row measures.

**Evidence.** BLUEPRINT-01-hands.md 1.5.1: "There is no timer. It is lost once the constable has not seen Frank
for 7 s, or the gap is over 70 m while he is out of sight ... After losing him the constable searches the
last-seen streets for 30 to 120 real s; seen inside it, the same chase resumes." DP5-C01: "every chase ends
caught, lost, wrecked or at the edge, and none passes 4 real minutes. No bot's chase may pass 240 s." data/
police.json search_rules.after_a_lost_chase: duration_real_s {"min": 30, "max": 120, "draw": "one seeded draw per
lost chase", "chosen_draw": true}, search_radius_m 80, then "waits on that road for the rest of the night (night:
until 06:00; by day: 120 real s, then back on the route)". data/police.json custody: unit "game hours in custody;
the hours pass as skipped time, under 2 real minutes of play, so the 120 s hour is not played out",
play_real_s_at_most 120. BLUEPRINT-01 RT2-22: "Found nothing and no cause beyond running: Frank's name is taken
... and a word, no arrest."

**Mend, in STAGE-1-PROMPT C14 Finish,** replace:

> control back within 2 real minutes.

with:

> where the catch ends in custody, time in custody passes as skipped time, under 2 real minutes of play
> (data/police.json custody; play_real_s_at_most 120).

**Why.** The only under-2-real-minute figure in the parts or data is custody's own row (data/police.json custody:
"the hours pass as skipped time, under 2 real minutes of play"), so the mend scopes the Finish's time claim to
the catch that ends in custody and quotes that row rather than an unmeasured phrase. RT2-22's catch with nothing
found and no cause beyond running is not an arrest (name taken and a word), carries no custody and is outside the
mend's scope. The search after a lost chase keeps its own 30 to 120 real s band (data/police.json search_rules,
DP5-C03) and the 4-minute chase ceiling stays DP5-C01's check.

### 2. 1.5.2's Standard says "none yet", while its own How it works and Test give speeds, rules and the band (question for the advisor)

**Problem.** C14 builds 1.5.2, whose Standard reads "none yet: catch-up speeds and give-up rules to be measured",
yet its How it works states the speeds (5.2 against 5.5 m/s), the hand-on-the-collar catch and the give-up rule
(7 s or 70 m), and its Test names the DP5-C02 band (median 30 to 90 s); Status is pending and data/police.json's
open_points says G4's constable run speed 5.2 m/s is PENDING on footage (prototype 4.2). An oracle cannot tell
whether these figures are the bar now or are still to be measured.

**Evidence.** BLUEPRINT-01-hands.md 1.5.2: "He runs at Frank's run speed less about 5% (5.2 against 5.5 m/s) by
the routes of his own routine. From 10 m behind a runner on a straight Frank closes in about 33 s; a gap over
about 25 m is closed only by a better line. A hand on the collar from within 1 m behind, then let go, talk or the
lower rungs; breaking sight for 7 s or 70 m loses him and he goes home or to a friend. As with every chase there
is no timer; a foot chase is a median of 30 to 90 s." Its Standard: "none yet: catch-up speeds and give-up rules
to be measured Test: S: a runner can be caught by a direct line and lost by a slow one; no timer, foot chase
median 30 to 90 s (DP5-C02); addendum rules ER-PURSUE-01 to 02". Status: pending. data/police.json open_points:
"G4's constable run speed 5.2 m/s is PENDING on footage (prototype 4.2)." DP5-C02's band is median 30 to 90 s
for a foot chase and its Status is pending; DP5-C03's 30 to 120 s is the search after a lost chase.

**Question for the advisor (recommended option first).** Are the 5.2 against 5.5 m/s speeds and the 7 s and 70 m
rules the bar for C14's oracle now, or still to be measured?
- Recommended: the written figures are provisional first values the C14 oracle checks now, beside DP5-C02's
  median 30 to 90 s band; if approved, in BLUEPRINT-01-hands.md 1.5.2 Standard replace "none yet: catch-up speeds
  and give-up rules to be measured" with "Provisional first values pending measurement: a runner at 5.2 m/s
  against Frank's 5.5 m/s; caught by a hand on the collar from within 1 m behind; lost by 7 s unseen or a gap over
  70 m; no timer; foot chase median 30 to 90 s (DP5-C02); addendum rules ER-PURSUE-01 to 02", keeping Status
  pending.
- Alternative: the speeds and give-up rules stay to be measured; the oracle checks only the Test's direct-line
  catch and slow-line loss and DP5-C02's 30 to 90 s median, and 1.5.2's Standard stands as written with Status
  pending.

---

## What slice 2 took first

Claude's check 1 of the slice 1 hand-off was acted on: the stranded S02 whole proof and the unverified fare story
became advisor questions, the authority order of the 24 Nov fare ruling was put right, the C11 Routes item was
dropped, C10's Data line cites only S02's card with the scenes-file question left open, C11's data/tools/ item was
checked by reading G18 and 1.6.10 in full, C14's "control back" was tied to custody's row and 1.5.2 became a
question with the DP5-C02 band, and the counts were recounted.

## What slice 3 took

Claude's check 2 of the slice 2 hand-off was acted on: the C13 NOTE was reworded so the phrase the hand-off's
grep said was absent is absent; C14 item 1 scopes its mend to the catch that ends in custody and states RT2-22's
no-arrest case carries no custody; C13 item 1 says the 120 s second-constable check is the one that needs 10 m
(the 240 s single-constable check passes at 6 m too); C8 item 1 drops the unsourced night figure; C9 item 2 says
"the earlier rounded figure was 28"; C12 item 1 ends its Finish mend with a full stop and keeps only
"src/game/sim/" in the builder's Reads, with the verifier running A2's O3 in its scratch tree. The counts are
unchanged: 17 problems, 4 mends, 13 questions.

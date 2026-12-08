# FABLE-PLAN-1: which stage 1 steps get Fable, planned ahead within a weekly Fable budget

Written 8 December 2026 by a helper for the advisor, from the job brief production/lane/advisor/jobs/FABLE-PLAN-1.md. A proposal: nothing in the live build was changed. His page for it is production/lane/build-plan/fable-plan/index.html (the advisor publishes it). The arithmetic is production/lane/build-plan/fable-plan/plan.py, run on stage-1-build's build/STATE.json of 08:22 (c4a12782c); its output is plan.json beside it. Every rate below is an estimate unless it says measured.

His point and question (8 Dec, 08:31 to 08:4x): the usage page has its own weekly Fable meter; his line for it is 95% (RULINGS 8 Dec); he does not want "switch to Opus when Fable runs out"; he asked: "Any way of deciding ahead of time what goes to Fable and what goes to Opus?"

Inputs read: BUILD-METHOD.md sections 1, 4.1, 4.2, 4.5, 4.6, 4.7, 4.8 and 7; STAGE-1-PROMPT.md headings 4 and 5 (all 60 blocks); STAGES.csv (its columns only; the step rows and hours come from STAGE-1-PROMPT and STATE.json); EFFICIENCY-PLAN-2026-12.md; RULINGS.md (the models line of 8 Nov, the lines of 7 and 8 Dec); stage-1-build's build/STATE.json (every session line), tools/lane/build/heartbeat.py, tools/lane/build/readings.py, build/briefs/build.md; production/lane/advisor/jobs/HEARTBEAT-PROMPT-STAGE1.md; ADVISOR-COMMITMENTS.md and DECISIONS.md for the readings and the rate.

## Shortfalls first

1. The Fable rate is one reading: 34% at 08:31 on 8 Dec, after the fight-ring scout (7 Dec, Fable at normal effort) and A1's 247 builder minutes. About 4.6 to 5 Fable hours, so about 7 Fable points a Fable builder hour. It could be off by half either way; every result is given at 3.5, 7 and 14.
2. That the Fable meter resets with the weekly allowance (Monday 13:00 Zurich) is assumed from the brief's "since Monday 13:00"; not confirmed on the usage page.
3. The build's builder hours a week come from the overall meter: the measured 2.7 points a build session hour (one night stretch, 22:41 to 07:24, 30% to 40%, the PC's small use counted in, so it errs high), the build's share of the week (about 55 points: the 85 line less about 30 for the advisor, the PC and the weekly tasks, EFFICIENCY-PLAN's estimate of 23 to 36) and the method's overhead prior (m 1.6, BUILD-METHOD 4.7, until gate 1 measures it). m is read as 4.7 defines builder points: the build sessions' points shared out by minutes to the build role, so a build session's own set-up minutes sit in the builder's points (2.7 / 0.86 = about 3.15 a builder hour) and m adds the verifier, reviewer, gates and idle firings. The result, about 11 builder hours a week, is an estimate. If the heartbeat's minutes inside build sessions are counted in m instead, it is about 12.7; at overhead 1.3 about 13.4; with the night's own light mix up to about 17. At 12.7 or more the Fable meter binds at today's rate (3.2).
4. Opus's cost on the overall meter per builder hour is unknown until the A2 and A3 trial; the plan assumes it equals Fable's.
5. A1 is no fair guide to step size yet: 247 builder minutes over eight slices (STATE.json lists eight build sessions, four an attempt; the brief said nine) against a planned 54 to 84, and most of them ran without the ready-made start, a harness fault mended at 07:37. The plan uses the top of each step's planned range, and shows double that as the A1-like case; A1 itself stands near three times its top so far, mostly from the harness fault.
6. The need scores are judgement, written from the step blocks and BUILD-METHOD's phase notes, not measured.
7. The crowd scout's week. BUILD-METHOD 4.8 has both scouts run one at a time after the Monday reset of 7 December, that is this week; the advisor's register of 7 Dec 18:05 keeps the crowd scout on the waiting list for before the crowd step (C1). The plan budgets it in C1's week (W4). If it runs this week instead, this week's Fable budget drops from 46 to 39 points at rate 7 (nothing moves: A1's last hour and A4a need about 17), to 32 at rate 14 (A4a then moves to Opus with a Fable rescue: A1 1.0 + A4a 1.4 = 2.4 hours against 2.3), and to 42.5 at rate 3.5 (nothing moves); W4 then gains the scout's 7 back.

## 1. The method

### 1.1 The rule

- The week's Fable budget: 95 (his line) less a rescue reserve of 15 Fable points, less any scout that week (about one Fable hour each, an estimate: the fight-ring scout ran at Fable's normal effort in the advisor's session, he asked for maximum effort next time, and 4.8 has scouts run in his own Fable chat, which spends the same meter), less what the meter already shows. In a full week that leaves 80 points for planned steps; in the crowd scout's week about 73.
- Each Monday the budget is spent ahead of time on that week's first-of-its-kind steps, highest need score first (ties in build order), each costed at its planned hours (top of range, times the measured hours ratio once two steps are green). Steps that do not fit run on Opus 5.5 with a Fable rescue. Volume steps run on Opus with a Fable rescue once the trial's row allows it (BUILD-METHOD 4.8). A2 and A3 are the trial and stay on Opus for every attempt, with no rescue, so the trial stays clean.
- A rescue: an Opus step whose first attempt fails its verification makes its next attempt on Fable, paid from the reserve, if the projection leaves room for that attempt (its slices left, at most four, about half an hour each); otherwise on Opus with a note.
- The guard: before every slice of a step planned on Fable, if the projected Fable meter plus one slice would reach 95, that slice runs on Opus with a note in STATE.json's session line. Nothing ever waits for Fable: the Fable meter never makes heartbeat.py print wait.
- Spare Fable flows down: when a first-of-its-kind step planned on Opus opens and the projection still covers it, every Fable step left in the week and the reserve, it takes Fable. This is the plan's own reading of the 21 Nov clause in RULINGS' 4 Nov advisor-channel line ("spare allowance before a reset funds planned or waiting work unasked"), which speaks of the overall allowance; carrying it to the Fable meter is part of what decision 1 adopts. Spare never goes to volume steps, which 4.8 keeps on Opus once the trial allows, and never to checks, reviews or gates (4.8: never on Fable).
- The model is fixed when an attempt starts; only the guard can change it between slices, and only from Fable to Opus. The attempt limits of 4.5 are unchanged.
- The overall allowance rule of 4.6 (P + r under 85) is unchanged and is checked first; a Fable slice must pass it like any other.

### 1.2 The projection of the Fable meter

PF = the newest counted Fable reading + the Fable builder hours since it × f. Fable builder hours are the builder minutes of slices whose builder was Fable (STATE.json's session lines), plus any scout's hours. f is measured over two Fable readings with at least one Fable builder hour between them; until one interval is measured, f is 7; until two intervals are measured, the projection uses the higher of the newest measured f and 7 (the safe side). With no Fable reading since the reset, PF starts from 0 at the reset; with the newest Fable reading over 24 hours old, f is raised by half, as 4.6 does for the overall meter.

### 1.3 How the plan is re-made each Monday

After the first Fable reading since the reset, the advisor runs the planning script under the lease (an advisor write, 4.6) and posts one row to his page:
1. Rates: f from last week's Fable readings; the builder hours the build actually had last week (STATE.json), in place of the 11-hour estimate; the hours ratio over green steps (A1's harness-lost slices left out).
2. Trial verdicts. The A2 and A3 row (4.8): if Opus ties, volume steps stay on Opus with a rescue. If Fable leads by a third, 4.8 keeps every step on Fable; the volume steps then join the ranking with their need scores (all 4 or under, so they take Fable only from spare), and the weekly budget still decides, since his ruling of 8 Dec ("planned ahead within that budget") is newer than the trial's rule of 3 Dec (BUILD-METHOD 4.9: newer wins within a level). At today's estimate all 60 steps on Fable would fit in every week but W4 (about 78 against the 73 left after the crowd scout, so B9, the lowest need, stays on Opus); above about 7.1 points an hour (W7: 11.2 hours against 80) they would not. The second trial (decision 2), if he says yes: if both its Opus steps pass their first verification at no more overall points per green share than the Fable steps beside them, first-of-its-kind steps scoring 6 or under move to Opus with a rescue whenever Opus is the cheaper on the overall meter. If Opus proves close on new work, Fable shrinks towards the hardest steps and the rescues.
3. Placement: the coming week's steps by the midpoint of their planned hours; rank, assign, write each step's builder into STATE.json; the row names the week's Fable steps, the reserve and f.

### 1.4 What the rule keeps and what it changes

Kept: his Fable line (RULINGS 8 Dec); one Fable builder at maximum effort, never several (RULINGS 8 Nov, 20 Nov), rescues included; checks, reviews and gates on Opus (4.8); the builder the only subagent (4.2); the trial on A2 and A3 and its row before any volume step switches (4.8); the attempts (4.5); the overall allowance rule (4.6).

Changed, so his yes is needed (decision 1):
- BUILD-METHOD 4.8 and STAGE-1-PROMPT heading 4 say a first-of-its-kind step is built by Fable (his yes of 2 and 4 Dec to scout, note, build). Under the plan it is built by Fable within the week's budget, and by Opus with a Fable rescue when the budget does not cover it. At today's estimate that changes no step; at double the rate it moves 17.
- The trial's outcome. 4.8 says that if Fable leads by a third, every step stays on Fable. The plan reads his ruling of 8 Dec as governing that case too: volume steps join the ranking within the budget instead of all going to Fable (1.3). That is a change to 4.8's wording.
- The guard. It can switch a step planned on Fable to Opus between two slices of one attempt, which nothing in 4.5 or 4.8 does today.
- A new advisor write. The Monday re-plan writes each step's builder into STATE.json under the lease; 4.6 lists the advisor's writes to stage-1-build as lab notes and a cleared block or pause, so this one is added.
- The spare rule's reading of the 21 Nov clause (1.1).
- The heartbeat task's prompt, line 4e (section 4). Scheduled tasks change only on his ask, so his yes to decision 1 is that ask, and the page says so.

## 2. Fable need per step

Four measures, each 0 to 3: New (how new the mechanism is in this codebase), Judgement (how much rests on what no oracle fully tests: feel, look, people's behaviour, the story's staging), Built on (how much later work builds on it), Redo (how costly a weak version would be to redo later). Need is their sum, 0 to 12. Scouts count as Fable: the fight-ring scout is spent (in the 34%), the crowd scout before C1 is budgeted in its week. Volume steps default to Opus.

| Step | Title | Mark | New | Judgement | Built on | Redo | Need | Why |
|---|---|---|---|---|---|---|---|---|
| A1 | The start and the fixed step | first | 3 | 0 | 3 | 3 | 9 | the fixed step, clock and timing every later step stands on; all checks are numbers |
| A2 | Dead rules to zero | volume (trial) | 1 | 0 | 1 | 1 | 3 | clearing dead rules in code that exists; a script counts the result |
| A3 | The data spine | volume (trial) | 1 | 0 | 3 | 2 | 6 | loading and checking data files to schemas; many readers, but a checker tests it whole |
| A4a | Quay Street from the map | first | 3 | 2 | 3 | 2 | 10 | the first 3D street from the map; every later street step and look builds on it |
| A4 | Walking off the ferry | first | 3 | 3 | 3 | 2 | 11 | walking, camera and input: the feel every minute of play rests on |
| A5 | Talking to Sheila | first | 3 | 2 | 3 | 2 | 10 | the first talk: the path every later conversation extends |
| A6 | Saving and loading | first | 3 | 0 | 3 | 3 | 9 | the save and its converters; a weak format costs a migration at every later record |
| C5 | The grade and the light | first | 3 | 3 | 2 | 2 | 10 | the grade and the light: judged by eye, and every later view is judged on it |
| C6 | Wet streets and rain | first | 2 | 3 | 1 | 1 | 7 | wet rows on C5's materials: mostly look, little that builds on it |
| C7 | Night and air | first | 2 | 3 | 1 | 1 | 7 | night on C5's light: mostly look, little that builds on it |
| B1 | The Labs menu and the walking lab | first | 2 | 1 | 2 | 1 | 6 | the labs frame (menu, reset, notes) that every lab reuses; checks are plain |
| B2 | The cab | first | 3 | 2 | 3 | 2 | 10 | the first car on a fixed physics step: driving, fares and chases all rest on it |
| B3 | The driving yard | first | 2 | 3 | 2 | 2 | 9 | driving feel tuned in six drills on B2's car |
| B4 | The fight core | first | 3 | 3 | 3 | 3 | 12 | the fight core: feel, timing and weight, reused by the ring, the town's fights and the guns |
| B5 | The fight ring | first, scout | 2 | 3 | 2 | 2 | 9 | the ring's bots and tempers on B4's core; feel judged, shares tested (scout note done) |
| B6 | Sight and sound | first | 3 | 1 | 3 | 3 | 10 | the sight and sound map: stealth, witnesses, memory and recognition all read it |
| B7 | The stealth yard | first | 2 | 2 | 1 | 1 | 6 | glance and foot tail on B6's map; a small new behaviour |
| B8 | The player's gun | first | 3 | 2 | 2 | 2 | 9 | the player's gun: new aiming and shot rules, feel judged; the range's next steps build on it |
| B8b | Armed men and cover | first | 2 | 2 | 2 | 1 | 7 | armed men and cover on B8's rules |
| B8c | Crews, flanks and the hunt | first | 2 | 3 | 1 | 1 | 7 | crews and flanks: group behaviour judged by eye; the range only in stage 1 |
| B9 | The labs page | volume | 0 | 1 | 0 | 0 | 1 | publishing a page of built labs |
| C1 | The crowd | first, scout | 3 | 3 | 3 | 2 | 11 | the crowd and schedules: people's behaviour and look, every world line rests on it (crowd scout before it) |
| C1b | Bodies, faces and clothes | first | 2 | 3 | 1 | 1 | 7 | bodies, faces and clothes from the existing pack: look judged, little builds on it |
| C2 | Sheila's walk-round | volume | 1 | 2 | 0 | 0 | 3 | a walk-round on the routine and talk paths already built |
| C2b | The Hook's sound | first | 2 | 2 | 1 | 1 | 6 | the Hook's sound loops and walls; heard, judged partly by ear |
| C2c | The radio station | first | 2 | 1 | 1 | 1 | 5 | the radio station's hours and filter; plain checks |
| C3 | The act menu | first | 3 | 2 | 3 | 3 | 11 | the act menu and the deed record: every talk and every memory reads deeds |
| C4 | The Ledger | first | 3 | 2 | 3 | 2 | 10 | the Ledger and its trace from deeds; the trace is an invariant from here |
| C7b | The rest of the Hook and its traffic | first | 2 | 2 | 2 | 1 | 7 | traffic and the rest of the map; fares, chases and the day shift drive on it |
| C8 | Fares by landmark | first | 3 | 1 | 3 | 3 | 10 | money as a thing and recorded flows: every later money step and the invariant rest on it |
| C8b | The radio set and the telephone | volume | 1 | 1 | 0 | 0 | 2 | the radio set and phone on proven sound paths |
| C9 | The watch, the clocks and dusk | volume | 1 | 1 | 0 | 0 | 2 | clocks and dusk on the proven clock |
| C10 | Ron's ask | first | 3 | 2 | 2 | 2 | 9 | jobs, asks, decisions and the wait key: a new kind of system |
| C11 | The coat and the drawer | first | 3 | 1 | 3 | 3 | 10 | things with owners: searching, theft and the coat slot all rest on it |
| C12 | One owner per fact | volume | 1 | 0 | 2 | 1 | 4 | one owner per fact: a tidy-up of existing code; checks are plain |
| C13 | The constable | first | 3 | 3 | 2 | 2 | 10 | the constable: a person's judgement of what he saw, staged by routine, not by Frank |
| C14 | Chase and search | first | 2 | 2 | 1 | 1 | 6 | chase and search on the street graph and C13's constable |
| C15 | Fail forward | first | 2 | 3 | 2 | 2 | 9 | fail forward: what each failure opens is story staging no oracle fully tests |
| C16 | The yard, the lanes and the landing | volume | 1 | 2 | 0 | 1 | 4 | S05 on systems already built; gate 2 follows |
| C17 | The debt book | first | 3 | 1 | 3 | 3 | 10 | the ledger of obligations: debts and the economy every later deal reads |
| C18 | Fronting up | first | 2 | 3 | 2 | 2 | 9 | ties decide who gathers and steps in: people's behaviour, read again later |
| C19 | It comes back | first | 3 | 3 | 3 | 3 | 12 | memory, news and the town's reading of Frank: the heart of the game, all later stories rest on it |
| C20 | The count and the wash | first | 2 | 2 | 1 | 1 | 6 | the count and the wash on C8's money flows |
| C21 | Every act on suggested lines | volume | 1 | 1 | 0 | 0 | 2 | more acts on the proven suggested-line path |
| C22 | Every act by pad and typed | volume | 1 | 1 | 0 | 0 | 2 | more acts by pad and typed on proven paths |
| C23 | The day shift | volume | 1 | 2 | 0 | 0 | 3 | S07 on fares and systems already built |
| C24 | Lee's £15 three ways | first | 2 | 3 | 1 | 1 | 7 | three routes and watchers' reading: staging judged |
| C25 | The first fight in the town | first | 2 | 3 | 2 | 2 | 9 | bystanders gather and step in: people's behaviour, the first fight in the town |
| C26 | The named witness | first | 2 | 3 | 2 | 2 | 9 | recognition by relationship: behaviour, and later witness logic builds on it |
| C27 | Searching a downed man | first | 2 | 1 | 1 | 1 | 5 | searching a downed man on C11's owned things |
| C28 | The town by hour and weather | volume | 1 | 2 | 0 | 1 | 4 | the town by hour and weather on C1's crowd |
| C29 | Happenings | first | 2 | 2 | 1 | 1 | 6 | happenings by repeat rules |
| C30 | A side story | volume | 1 | 2 | 0 | 0 | 3 | one side story on systems already built |
| C31 | Minding | volume | 1 | 1 | 0 | 0 | 2 | the minding job by its data |
| C32 | Hold-ups, light | first | 2 | 2 | 1 | 1 | 6 | a weapon drawn at a counter answered by the rules |
| C33 | The quiet routes | volume | 1 | 2 | 0 | 0 | 3 | quiet routes on proven stealth and locks |
| C34 | The counter lift and the coat slot | first | 2 | 2 | 1 | 1 | 6 | the counter lift and the coat slot on owned things |
| D1 | The guards over every story | volume | 1 | 1 | 0 | 0 | 2 | guards run over every story |
| D2 | The first-hour bars | volume | 1 | 1 | 0 | 0 | 2 | first-hour bars measured on the stepped clock |
| D3 | Replay and hand-off | volume | 1 | 1 | 0 | 0 | 2 | the chain replay and the hand-off |

Need 9 or more: 25 steps. Need 6 or under among the first-of-its-kind steps: 10 (B1, B7, C2b, C2c, C14, C20, C27, C29, C32, C34).

## 3. The budget

### 3.1 Rates

| Quantity | Value | Source |
|---|---|---|
| Fable points a Fable builder hour, f | about 7 (3.5 and 14 shown) | one reading, 34% at 08:31 8 Dec; estimate |
| Overall points a build session hour, r | 2.7 | measured, night of 7 to 8 Dec (reports row 2026-12-08-0745-advisor) |
| Builder minutes a build session minute | 247 of 288 (0.86) | measured, STATE.json |
| Overall points a builder hour, all roles | about 5.0 (2.7 / 0.86 × 1.6) | m 1.6 is the method's prior, over build-role session points (shortfall 3); about 4.3 if the heartbeat's minutes count in m |
| The build's share of a week | about 55 points | 85 less about 30 for others; estimate |
| Builder hours a week | about 11 (about 4.5 for the rest of this week) | 55 / 5.0; this week 85 less 42% less about 20 for others |
| Wall time to spend a week's share | about 2 days of hourly firings | 3.75 session hours in 8.7 hours of night, so about 1.15 points an hour |

### 3.2 Fable hours a week

| | Rate 3.5 | Rate 7 | Rate 14 |
|---|---|---|---|
| Full week: 95 less 15 reserve = 80 points | 22.9 h | 11.4 h | 5.7 h |
| The crowd scout's week (W4): 80 less one scout hour | 21.9 h | 10.4 h | 4.7 h |
| This week: 95 less 15 less 34 already = 46 points (A1's last hour comes out of it) | 13.1 h | 6.6 h | 3.3 h |
| Builder hours the overall meter allows a week | about 11 | about 11 | about 11 |
| First-of-its-kind steps on Fable | 42 of 42 | 42 of 42 | 25 of 42 |

So at today's estimate the Fable meter is not what stops the build, but only just: about 11 builder hours a week, all on Fable, would cost about 77 Fable points, under the 80 left after the reserve. The weeks of 14 and 21 December are all first-of-its-kind work (10.9 and 11.1 hours), so the budget binds there above about 7.3 and 7.2 points an hour (W3 plans 77.7 of 80 at rate 7: a margin under 3 points); the crowd scout's week binds above about 7.8; the later weeks, with more volume steps, above 8.7 to 21. Averaged over the stage (first-of-its-kind steps are 74% of the planned hours) the line would be about 10, but the weeks are what count. If every step were on Fable (the trial's Fable-leads case), it binds above about 7.1. More builder hours a week bind it harder: at about 13.4 a week (overhead 1.3), 38 of the 42 first-of-its-kind steps keep Fable at rate 7 and 21 at rate 14; at about 12.7 (the other reading of m) it binds at rate 7 too.

### 3.3 The steps, their assignment and their week

Weeks run from one Monday 13:00 reset to the next; a step's week is the one holding the midpoint of its planned hours at about 11 builder hours a week. Assignment is at rate 7 (the estimate); the next two columns show it at double and at half.

| Step | Title | Mark | Need | Assignment (Fable rate 7) | At rate 14 | At rate 3.5 | Week | Week at A1's pace |
|---|---|---|---|---|---|---|---|---|
| A1 | The start and the fixed step | first | 9 | Fable | Fable | Fable | W1 (to 14 Dec) | W1 |
| A2 | Dead rules to zero | volume (trial) | 3 | Opus (trial, no rescue) | Opus (trial, no rescue) | Opus (trial, no rescue) | W1 (to 14 Dec) | W1 |
| A3 | The data spine | volume (trial) | 6 | Opus (trial, no rescue) | Opus (trial, no rescue) | Opus (trial, no rescue) | W1 (to 14 Dec) | W1 |
| A4a | Quay Street from the map | first | 10 | Fable | Fable | Fable | W1 (to 14 Dec) | W2 |
| A4 | Walking off the ferry | first | 11 | Fable | Fable | Fable | W2 (14 to 21 Dec) | W2 |
| A5 | Talking to Sheila | first | 10 | Fable | Fable | Fable | W2 (14 to 21 Dec) | W2 |
| A6 | Saving and loading | first | 9 | Fable | Opus, Fable rescue | Fable | W2 (14 to 21 Dec) | W2 |
| C5 | The grade and the light | first | 10 | Fable | Fable | Fable | W2 (14 to 21 Dec) | W3 |
| C6 | Wet streets and rain | first | 7 | Fable | Opus, Fable rescue | Fable | W2 (14 to 21 Dec) | W3 |
| C7 | Night and air | first | 7 | Fable | Opus, Fable rescue | Fable | W2 (14 to 21 Dec) | W3 |
| B1 | The Labs menu and the walking lab | first | 6 | Fable | Opus, Fable rescue | Fable | W2 (14 to 21 Dec) | W3 |
| B2 | The cab | first | 10 | Fable | Fable | Fable | W2 (14 to 21 Dec) | W4 |
| B3 | The driving yard | first | 9 | Fable | Fable | Fable | W3 (21 to 28 Dec) | W4 |
| B4 | The fight core | first | 12 | Fable | Fable | Fable | W3 (21 to 28 Dec) | W4 |
| B5 | The fight ring | first, scout | 9 | Fable | Opus, Fable rescue | Fable | W3 (21 to 28 Dec) | W5 |
| B6 | Sight and sound | first | 10 | Fable | Fable | Fable | W3 (21 to 28 Dec) | W5 |
| B7 | The stealth yard | first | 6 | Fable | Opus, Fable rescue | Fable | W3 (21 to 28 Dec) | W5 |
| B8 | The player's gun | first | 9 | Fable | Opus, Fable rescue | Fable | W3 (21 to 28 Dec) | W5 |
| B8b | Armed men and cover | first | 7 | Fable | Opus, Fable rescue | Fable | W3 (21 to 28 Dec) | W6 |
| B8c | Crews, flanks and the hunt | first | 7 | Fable | Opus, Fable rescue | Fable | W4 (28 Dec to 4 Jan) | W6 |
| B9 | The labs page | volume | 1 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W4 (28 Dec to 4 Jan) | W6 |
| C1 | The crowd | first, scout | 11 | Fable | Fable | Fable | W4 (28 Dec to 4 Jan) | W6 |
| C1b | Bodies, faces and clothes | first | 7 | Fable | Fable | Fable | W4 (28 Dec to 4 Jan) | W7 |
| C2 | Sheila's walk-round | volume | 3 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W4 (28 Dec to 4 Jan) | W7 |
| C2b | The Hook's sound | first | 6 | Fable | Opus, Fable rescue | Fable | W4 (28 Dec to 4 Jan) | W7 |
| C2c | The radio station | first | 5 | Fable | Opus, Fable rescue | Fable | W4 (28 Dec to 4 Jan) | W7 |
| C3 | The act menu | first | 11 | Fable | Fable | Fable | W4 (28 Dec to 4 Jan) | W8 |
| C4 | The Ledger | first | 10 | Fable | Fable | Fable | W5 (4 to 11 Jan) | W8 |
| C7b | The rest of the Hook and its traffic | first | 7 | Fable | Opus, Fable rescue | Fable | W5 (4 to 11 Jan) | W8 |
| C8 | Fares by landmark | first | 10 | Fable | Fable | Fable | W5 (4 to 11 Jan) | W9 |
| C8b | The radio set and the telephone | volume | 2 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W5 (4 to 11 Jan) | W9 |
| C9 | The watch, the clocks and dusk | volume | 2 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W5 (4 to 11 Jan) | W9 |
| C10 | Ron's ask | first | 9 | Fable | Opus, Fable rescue | Fable | W5 (4 to 11 Jan) | W9 |
| C11 | The coat and the drawer | first | 10 | Fable | Fable | Fable | W5 (4 to 11 Jan) | W9 |
| C12 | One owner per fact | volume | 4 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W5 (4 to 11 Jan) | W10 |
| C13 | The constable | first | 10 | Fable | Fable | Fable | W6 (11 to 18 Jan) | W10 |
| C14 | Chase and search | first | 6 | Fable | Opus, Fable rescue | Fable | W6 (11 to 18 Jan) | W10 |
| C15 | Fail forward | first | 9 | Fable | Opus, Fable rescue | Fable | W6 (11 to 18 Jan) | W11 |
| C16 | The yard, the lanes and the landing | volume | 4 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W6 (11 to 18 Jan) | W11 |
| C17 | The debt book | first | 10 | Fable | Fable | Fable | W6 (11 to 18 Jan) | W11 |
| C18 | Fronting up | first | 9 | Fable | Opus, Fable rescue | Fable | W6 (11 to 18 Jan) | W11 |
| C19 | It comes back | first | 12 | Fable | Fable | Fable | W6 (11 to 18 Jan) | W12 |
| C20 | The count and the wash | first | 6 | Fable | Fable | Fable | W7 (18 to 25 Jan) | W12 |
| C21 | Every act on suggested lines | volume | 2 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W7 (18 to 25 Jan) | W12 |
| C22 | Every act by pad and typed | volume | 2 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W7 (18 to 25 Jan) | W12 |
| C23 | The day shift | volume | 3 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W7 (18 to 25 Jan) | W13 |
| C24 | Lee's £15 three ways | first | 7 | Fable | Fable | Fable | W7 (18 to 25 Jan) | W13 |
| C25 | The first fight in the town | first | 9 | Fable | Fable | Fable | W7 (18 to 25 Jan) | W13 |
| C26 | The named witness | first | 9 | Fable | Fable | Fable | W7 (18 to 25 Jan) | W13 |
| C27 | Searching a downed man | first | 5 | Fable | Opus, Fable rescue | Fable | W7 (18 to 25 Jan) | W14 |
| C28 | The town by hour and weather | volume | 4 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W8 (25 Jan to 1 Feb) | W14 |
| C29 | Happenings | first | 6 | Fable | Fable | Fable | W8 (25 Jan to 1 Feb) | W14 |
| C30 | A side story | volume | 3 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W8 (25 Jan to 1 Feb) | W14 |
| C31 | Minding | volume | 2 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W8 (25 Jan to 1 Feb) | W15 |
| C32 | Hold-ups, light | first | 6 | Fable | Fable | Fable | W8 (25 Jan to 1 Feb) | W15 |
| C33 | The quiet routes | volume | 3 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W8 (25 Jan to 1 Feb) | W15 |
| C34 | The counter lift and the coat slot | first | 6 | Fable | Fable | Fable | W8 (25 Jan to 1 Feb) | W15 |
| D1 | The guards over every story | volume | 2 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W8 (25 Jan to 1 Feb) | W15 |
| D2 | The first-hour bars | volume | 2 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W8 (25 Jan to 1 Feb) | W16 |
| D3 | Replay and hand-off | volume | 2 | Opus, Fable rescue | Opus, Fable rescue | Opus, Fable rescue | W9 (1 to 8 Feb) | W16 |

### 3.4 Week by week, at rate 7

| Week | Steps (planned hours, top of range) | Builder hours | Fable hours planned | Fable meter at week's end, rate 7 | Fable hours that fit, rate 7 / 14 | Fable steps at rate 14 |
|---|---|---|---|---|---|---|
| W1 to 14 Dec | A1, A2, A3, A4a | 4.5 | 2.4 | 51 (plus the 15 reserve: 66) | 6.6 / 3.3 | A1, A4a |
| W2 14 to 21 Dec | A4, A5, A6, C5, C6, C7, B1, B2 | 10.9 | 10.9 | 76 (plus the 15 reserve: 91) | 11.4 / 5.7 | A4, A5, C5, B2 |
| W3 21 to 28 Dec | B3, B4, B5, B6, B7, B8, B8b | 11.1 | 11.1 | 78 (plus the 15 reserve: 93) | 11.4 / 5.7 | B3, B4, B6 |
| W4 28 Dec to 4 Jan | B8c, B9, C1, C1b, C2, C2b, C2c, C3 | 11.1 | 9.2 | 71 (plus the 15 reserve: 86) | 10.4 / 4.7 | C1, C1b, C3 |
| W5 4 to 11 Jan | C4, C7b, C8, C8b, C9, C10, C11, C12 | 10.8 | 7.8 | 55 (plus the 15 reserve: 70) | 11.4 / 5.7 | C4, C8, C11 |
| W6 11 to 18 Jan | C13, C14, C15, C16, C17, C18, C19 | 10.6 | 9.2 | 64 (plus the 15 reserve: 79) | 11.4 / 5.7 | C13, C17, C19 |
| W7 18 to 25 Jan | C20, C21, C22, C23, C24, C25, C26, C27 | 11.2 | 7.0 | 49 (plus the 15 reserve: 64) | 11.4 / 5.7 | C20, C24, C25, C26 |
| W8 25 Jan to 1 Feb | C28, C29, C30, C31, C32, C33, C34, D1, D2 | 11.0 | 3.8 | 27 (plus the 15 reserve: 42) | 11.4 / 5.7 | C29, C32, C34 |
| W9 1 to 8 Feb | D3 | 1.8 | 0.0 | 0 (plus the 15 reserve: 15) | 11.4 / 5.7 | none |

### 3.5 What it means for the end-of-December target

- By 31 December (this week's rest, the weeks of 14 and 21 Dec and the 28 Dec week's share, which the build spends in about two days): about 37.5 builder hours. At planned hours that is 26 steps, about 43 of the 100 shares: the thin slice, the look, all the labs with gate 1, the crowd, the bodies and the Hook's sound and radio. At double the planned hours (A1 itself stands near three times so far, mostly the harness fault), 14 steps and about 23 shares, the labs unfinished. Both are at best: no failed attempts counted.
- Stage 1 done, with the fix-round quarter (4.7): about mid-February 2027 at planned hours, early February with the night's lighter overhead, late April at A1's pace.
- The browser prototype by 31 December stays out of reach, as EFFICIENCY-PLAN-2026-12 found. The date is set by the overall weekly meter, which the build spends in about two days of hourly firings, not by Fable. Moving steps to Opus helps the date only if Opus costs fewer overall points per green share, which the A2 and A3 trial measures.

## 4. What would change (described, not made)

- tools/lane/build/readings.py: parse "Fable: M%" with an optional "at HH:MM" from the same rows of the reports collection (the PC's hourly rows, which advisor row 436 asked to carry it, and the advisor's reading rows), counted only after the reset; hand them to heartbeat.py in the rows file; a selftest case.
- tools/lane/build/heartbeat.py: take the Fable readings; measure f from them and the Fable builder minutes in STATE.json's session lines (1.2); project PF; on a build word, and on a verify word that opens a step, print a line "builder: Claude Fable 5.2 (planned)", "builder: Claude Opus 5.5 (planned)", "(trial)", "(rescue)", "(spare)" or "builder: Claude Opus 5.5 (Fable projected over its line: PF n)", worked out in that order: a trial step is Opus; a step planned on Fable is Fable unless PF plus one slice reaches 95; a step planned on Opus whose last attempt failed on Opus is Fable if PF plus the attempt's slices left stays under 95; a first-of-its-kind step planned on Opus is Fable if the spare covers it (1.1); otherwise Opus. The --json output gains the builder. The Fable meter never makes the word wait. Selftests with planted faults: a projection over the line must print Opus; a failed Opus attempt with room must print Fable; a trial step never prints Fable; a missing Fable reading falls back as 1.2 says.
- build/briefs/build.md step 4: "Model by the step's mark" becomes "Model: as heartbeat.py's builder: line says"; step 9's session line records the builder's model and the reason from that line. build/briefs/verify.md (also): the opening records the step's planned builder, and the verifier logs each attempt's model, as 4.8 already asks.
- build/STATE.json: per step "need" (the score) and "builder" (planned: fable, opus with fable rescue, or opus trial), with "builder_why" when the guard, a rescue or spare changed it; per session the builder's model and its reason (partly there today); a top-level "fable_plan" (week, f and its source, budget, reserve, scouts, made by, made at) and the Fable readings used.
- The heartbeat task's prompt, step 4e (production/lane/advisor/jobs/HEARTBEAT-PROMPT-STAGE1.md, pasted into the scheduled task): the sentence naming the models by mark becomes "Its model: as heartbeat.py's builder: line says."; step 3c adds that heartbeat.py also prints a builder: line. Scheduled tasks change only on his ask, so this goes with his yes to decision 1.
- Also, after his yes: BUILD-METHOD 4.8's "First of its kind" and STAGE-1-PROMPT heading 4's "Mark and model" lines say Fable within the week's budget, and each step block's second line drops the fixed model; a planning script (tools/lane/build/fable_plan.py) does 1.3; each lands on stage-1-build under the advisor's lease with a fresh check, between firings.

## 5. The page

production/lane/build-plan/fable-plan/index.html: the problem in two lines, the rule in three, the weekly budget, the 60 steps by week with their need and model, the end-of-December picture, two decisions. The advisor publishes it.

## 6. Review

One fresh reviewer, a separate headless session on Claude Opus 5.5 with read-only tools, checked the arithmetic and the rules (its words: REVIEW-FABLE-PLAN-1-2026-12-08.md). Verdict: PASS WITH FIXES, five must-fixes, seven should-fixes, all applied:
- Must-fix 1: the binding rate is per week, not the stage average: about 7.2 in the week of 21 Dec, a margin under 3 points at rate 7 (3.2).
- Must-fix 2: all 60 steps on Fable would not fit in W4 (the crowd scout's week); the Fable-leads case binds above about 7.1 (1.3).
- Must-fix 3: the page's headline and panel now say "only just" and name the margin.
- Must-fix 4: the three further changes a yes makes (the trial's outcome, the guard mid-attempt, the new advisor write) are listed in 1.4, and the page's decision 1 says a yes changes the heartbeat task's prompt.
- Must-fix 5: the crowd scout's timing against 4.8's wording and its effect at each rate (shortfall 7, Left open).
- Should-fixes: the spare rule's source quoted and marked as the plan's own reading; the scout's effort made consistent; the page's rule lines name the trial's no-rescue and the reserve's room and that volume goes to Opus only after the trial; decision 1 B keeps the guard; A1 described as near three times its top; the double-rate artefact named; m's definition named, with the other reading (about 12.7 hours a week) and what it does.
Checked and right by the reviewer: steps and hours per week, the Fable meter at each week's end, the Fable hours at the three rates, the counts (42 first, 16 volume, 2 trial; 25 kept at double; 38 and 21 at overhead 1.3), the end-of-December figures and end dates, and that the rule keeps one Fable builder at maximum effort, checks, reviews and gates on Opus, the builder as the only subagent, A2 and A3 clean, 4.5's attempts and 4.6's allowance rule.

## Decisions for him

1. Adopt the plan? A (recommended): yes, Fable goes by need score within each week's budget, the rest on Opus with a Fable rescue, nothing waits; at today's estimate every first-of-its-kind step stays on Fable. B: a fixed line instead, Fable only for the 25 steps scoring 9 or more, even in weeks when more would fit; the 95 guard still applies. Either way a yes also changes the method's model rule (BUILD-METHOD 4.8, STAGE-1-PROMPT heading 4) and the heartbeat task's prompt (line 4e), which only his ask can change.
2. A small second trial on new work? A (recommended): yes, Opus builds two low-need first-of-its-kind steps, B7 (the stealth yard) and C2c (the radio station), each with a Fable rescue; if both pass first time at no more cost, steps scoring 6 or under may move to Opus when that is cheaper. B: no, every first-of-its-kind step stays on Fable while the budget allows.

With no answer: 4.8 as it stands (every first-of-its-kind step on Fable), which at today's estimate is what the plan gives anyway; the heartbeat changes wait for his yes.

## Left open

- The Fable meter's reset time, assumed Monday 13:00.
- f after the second Fable reading; the PC's hourly rows must carry "Fable: M%" (advisor row 436).
- Opus's overall cost per builder hour (the trial, at A4 green).
- The overhead m (gate 1).
- The crowd scout's size and when it runs: before C1 (week 4 at the planned pace) as the register says, or this week as 4.8's wording says (shortfall 7).
- Which steps move at double the rate depends on each week's mix: a few need-6 steps (C20, C29, C32, C34) keep Fable while some need-9 steps (A6, B5, B8, C10, C15, C18) move. The Monday re-plan works week by week, so this is how the rule behaves, not a fault in the scores.

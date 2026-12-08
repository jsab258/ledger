# Review of FABLE-PLAN-1, 8 December 2026

A fresh headless reviewer (claude -p, Claude Opus 5.5, tools Read, Grep and Glob only) on the first draft. Its answer as given; every must-fix and should-fix was applied (FABLE-PLAN-1.md section 6).

PASS WITH FIXES

Must-fix:
1. Plan 3.2, para after the table: "The Fable meter starts to bind above about 10 points an hour with every first-of-its-kind step on Fable" is wrong. 10 is the stage-wide average (74% of hours). But the weeks of 14 and 21 Dec are all first-of-its-kind work: 10.9 h and 11.1 h against an 80-point budget, so the budget binds above about 7.2 (80/11.1). In the week of 28 Dec it binds above about 7.9 (73/9.2). Fix: "binds above about 7.2 points an hour in the weeks of 14 and 21 Dec (W3 plans 77.7 of 80 at rate 7)". Also say plainly that at rate 7 the margin is under 3 points.
2. Plan 1.3 point 2 says "all 60 steps on Fable would need about 77 points a week and fit; above about 7.3 they would not". This is wrong. In W4, the crowd scout's week, all steps on Fable cost 11.1 × 7 + 7 = 84.7, which is over the 80 budget. W7 binds above 80/11.2 = 7.1. Fix: "would fit in every week but W4 (about 85 with the crowd scout, so B9 and C2 stay on Opus); above about 7.1 they would not."
3. Page, h1 and the panel note: "At today's rate every new-kind step fits" needs its margin. Fix: add "only just: the week of 21 Dec plans 78 of the 80; at about 7.2 points an hour or more, the lowest-need steps start moving to Opus."
4. Plan 1.4 "Changed", decision 1 and the page's decision 1 leave out three changes his yes would make:
   - The trial outcome. 4.8 says "If Fable leads ... every step stays on Fable". Plan 1.3 instead puts volume steps into the budget ranking, reading the 8 Dec ruling as overriding 4.8. That is a change to 4.8 and must be named.
   - The guard. It can switch a first-of-its-kind step from Fable to Opus between slices, mid-attempt.
   - A new advisor write. The advisor's weekly write of each step's builder into STATE.json is not among 4.6's advisor writes (lab notes, a cleared block or pause).
   
   Fix: list all three under "Changed". Also add one sentence to the page's decision 1: "A yes also changes BUILD-METHOD 4.8 and the heartbeat task's prompt (step 4e)". As it stands the page never tells him his yes changes a scheduled task, so it does not count as his ask.
5. Crowd scout timing. 4.8 says both scouts run "one at a time after the Monday reset of 7 December", which is this week. The plan budgets the crowd scout in W4. If it runs this week, W1's budget drops from 46 to 39 points (32 at rate 14). At rate 14, A4a then moves to Opus, because A1 1.0 + A4a 1.4 = 2.4 h is over 32/14 = 2.3 h. Fix: in Shortfalls and Left open, state the conflict with 4.8 and its effect at each rate.

Should-fix:
1. Plan 1.1: "RULINGS 4 Nov: spare allowance ... funds planned work unasked". That clause is dated 21 Nov inside the 4 Nov line, and it reads "planned or waiting work". It is about the overall allowance, so extending it to Fable is the plan's own reading and should be marked as such.
2. Plan 1.1 says a scout costs "about one Fable hour each at maximum effort". Shortfall 1 says the fight-ring scout ran at normal effort, and 4.8 has scouts run in his own Fable chat. Make the two consistent.
3. Page rule line 2 leaves out that A2 and A3 get no rescue and that a rescue needs room in the reserve. Rule line 1 leaves out that volume steps go to Opus only after the trial row.
4. Decision 1 B: "whatever the meter shows" reads as overriding his 95% line. Say the guard still applies.
5. "A1's pace (double)" understates A1. It has used 247 minutes against a top of 84 (2.9 times) and is not finished. Say "double, A1 itself nearly three times so far, mostly harness".
6. The page key "Fable, kept even at double the rate" includes need-6 steps (C20, C29, C32, C34) while need-9 steps (B5, B8, C10, C15, C18) move. This is an artefact of packing each week separately. Add one line saying so.
7. Rates: if m (1.6) is defined over whole build-session points, dividing 2.7 by 0.86 as well counts setup twice (12.7 h a week, not 11). Name which definition is used.

Checked and right:
- Steps per week, builder and Fable hours for W1 to W9; Fable meter at each week's end (51, 76, 78, 71, 55, 64, 49, 27, 0).
- Fable hours a week: 22.9, 11.4, 5.7 for a full week; 21.9, 10.4, 4.7 in the scout week; 13.1, 6.6, 3.3 this week.
- 42 first-of-its-kind, 16 volume, 2 trial; 25 kept at rate 14 (17 moved); 38 and 21 at m 1.3; 25 steps scoring 9 or more; 10 scoring 6 or under. 74% of hours is first-of-its-kind; 5.0 points a builder hour; 247/288 builder minutes; 1.15 points an hour.
- By 31 Dec: 26 steps and 43.3 shares at planned hours; 14 steps and 23.3 shares at A1's pace. Stage end mid-February, early February at m 1.3, late April at A1's pace.
- Weeks and assignments agree across plan.json, the plan and the page.
- Rules kept: one Fable builder at maximum effort; checks, reviews and gates on Opus; the builder the only subagent; A2 and A3 clean; the attempts of 4.5 and the allowance rule of 4.6 unchanged.
- Page: no em dashes or italics, British spelling, colours as light and dark tokens, two decisions each with a recommendation.

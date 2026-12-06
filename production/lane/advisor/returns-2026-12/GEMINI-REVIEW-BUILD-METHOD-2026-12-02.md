This is an unusually grounded build plan. Most AI-agent plans ignore context rot, test gaming, and failure recovery; yours is clearly shaped by a real post-mortem (Section 3) and honest about its own blind spots (Section 1).

Even so, if you launch this unattended as written, **it will almost certainly stall or corrupt its own loop inside the first 24–48 hours**, waste roughly half your weekly allowance to overly conservative gating math, and leave major loopholes open for the builder to produce a thin, brittle game that passes its own checks.

Here is the full review, with every point marked **Fault** or **Taste**, its **Section**, and a **Concrete change**.

---

### 1. Where this method will most likely fail in practice, ranked

1. **Fault — Sections 4.6, 4.7, 5: The allowance headroom math stalls the build at ~45–55% every week, and the 24-hour reading cutoff kills multi-day unattended runs.**
   *Why it fails:* Section 4.6 refuses to start a step if `P + (next_step_planned_hours × r) >= 85%`, with `r >= 11` points/hour. For a 5% step like C1a or C1b at the top of the band (3.6 hours), `3.6 × 11 = 39.6` points—meaning the build **stops every week at 45.4% usage**, leaving ~40% of your weekly budget untouched. Worse, if you run another heavy project on your PC between two readings and the measured rate spikes to 20 points/hour, `r` jumps to 20 and stalls the build at 13% until two calmer readings arrive. On top of that, stopping whenever the newest reading is over 24 hours old means a sleeping PC or an offline weekend halts an "unattended multi-day" build automatically.
   *Concrete change:* Reserve budget per **one bounded work slice (1 hour)** rather than per whole step's upper-band hours; compute `r` from build-only intervals (or cap `r` at 12 points/hour for projection unless `P` itself exceeds the floor); and if no reading arrives for >24 hours, fall back for up to 72 hours to a conservative fixed burn rate (`12 points/hour`) with a 75% ceiling instead of halting cold.

2. **Fault — Sections 4.2, 4.5, 4.6: Foreground 1–4h subagents, manual 20-minute `STAMP` pushes, and WIP commits on `stage-1-build` will cause timeouts, split-brain double runs, and broken resume loops.**
   *Why it fails:* Four things collide here. First, keeping an Opus 5.5 conductor turn open in the foreground for 1–4 hours waiting on a Fable 5.2 subagent (plus replays, plus a 2-hourly checker, plus mend retries) invites cloud container timeouts and wasted parent-session overhead. Second, while the conductor is blocked on the subagent, the *builder* must remember to rewrite `STAMP` and `git push` every 20 minutes; a single 31-minute build/test/debug stall lets the next hourly heartbeat assume a crash, overwrite `STAMP`, and spawn a **second concurrent builder** on the same branch. Third, pushing half-finished mid-step code directly to `stage-1-build` breaks the resume routine: if a session crashes mid-refactor, the next heartbeat runs `S01's visible test once, mending it first if it fails` against half-written step C8 code and tries to "mend S01". Fourth, 4.2/4.6 never clarify whether a step hitting its time budget (`paused`) consumes one of the 2 attempts in 4.5—if it does, any underestimated step hits the 2-attempt cap and sets `STATE = blocked`.
   *Concrete change:* Never push incomplete WIP work to `stage-1-build`. Work on `wip/<step>`, push crash-recovery checkpoints there, and merge to `stage-1-build` only on `tests red` and conductor-verified `green`. Replace LLM-maintained `STAMP` pushes with a shell wrapper holding a hard timeout (`timeout 45m`) strictly shorter than the lease window (55 min), refreshing `STAMP` on a separate `build-meta` ref only while the child PID is alive. Explicitly separate `time-budget pause` (up to 4 clean resume slices) from `verification failure` (max 2 attempts, resetting cleanly to `tests red`).

3. **Fault — Sections 4.4, 4.5, 4.9, 5: Writing frozen end-to-end tests through raw inputs (`press`/`tick`/`screen`) before the game exists is unworkable for spatial/UI gameplay and triggers false blocks.**
   *Why it fails:* In a video game with physics, steering, combat, menus, and town layouts, an agent writing Playwright/input tests *before code exists* cannot know exact timings, turn radii, menu layouts, or camera angles. Those frozen tests will either be impossibly brittle (exhausting the 2-attempt cap and halting the whole build because later steps depend on them) or written so loosely that stubs pass them. Compounding this, steps like C1b (talk screen, act menu, suggested lines, R20, pad talk route, 4-page Ledger at whole-game shape, AI notice, subtitles, BRAIN-SWITCH) are wildly too big for 2.3–3.6 hours and will time out or fail repeatedly.
   *Concrete change:* Separate **frozen behavioural assertions** (what observable end-states, rendered cues, audio events, and invariants must hold) from **play drivers** (the input sequences that walk, drive, or click menus—allowed to evolve during the step and frozen only at `green`). Split bloated Phase C steps (especially C1a, C1b, C11b) into ~60–90 minute micro-steps.

4. **Fault — Sections 4.1, 4.5, 4.8, 3 (F11): Serial single-browser New-Game chain replays at every step will explode wall time and break whenever new global simulation rules land.**
   *Why it fails:* On 20 November, just 6 stories took 572 seconds (~9.5 min) on 2 cores, and 4.8 restricts deciding runs to one browser. By C10–C12, running visible tests twice + a second route + a full New-Game replay of 10–15 sequential stories (with 4-fps screen logging and full NPC position guards) will eat 30–60+ minutes per verification attempt. Worse, because stories chain off each other's saves inside a live town, adding legitimate global rules in C11a (hourly crowd routines and weather) will subtly shift NPC positions or timings in earlier stories, breaking frozen S02–S08 tests and incentivizing the builder to hack C11a to stay inert on Monday/Tuesday.
   *Concrete change:* During individual C-steps, test from **pinned fixture saves** plus a targeted regression smoke test (S01 + the immediately preceding story + stories sharing edited part IDs in `COVERAGE-1.csv`). Run the **full New-Game chain replay only at the four Gates and D2**. Require play drivers to navigate via `places`/`road`/`screen` cues rather than hardcoded tick counts.

5. **Fault — Sections 4.1, 5, 1.10: Spending 21% on abstract Phase A scaffolding and marching past Phase B without human feel verification risks weeks of wasted work.**
   *Why it fails:* Phase A builds whole-game schemas, ties, G26 reading, G12 sight/sound, and save-version migration converters before a single character walks or talks. That collides head-on with `dead rules zero` (4.5)—half of A4a/A4b's fields won't have consumers until late Phase C or Stage 2, forcing either invariant failures or fake no-op readers. Then Phase B builds 5 feel labs (walking, driving, fighting, stealth, gun range) and publishes them, but Phase C launches immediately without checking whether movement, camera, driving, combat, or the DualSense controller (1.10) actually feel right. Fixing feel after 15 stories are built will invalidate every story test.
   *Concrete change:* Build a thin vertical slice first (enough to walk, talk, save, and pass S01's core in ~10% of budget) and add A4a/A4b records just-in-time in the C steps that use them. Put a **hard human playtest pause after B5** (even 15 minutes on your controller) before spending 60% of your budget on Phase C.

6. **Fault — Sections 4.4, 4.5, 1.6: Option 2 gate tests written from prose alone will stall the build on checker bugs and un-debuggable redacted failures.**
   *Why it fails:* Writing fresh end-to-end game tests from prose alone at each gate is highly error-prone; a broken checker script looks like a broken game. If a gate fails twice, 4.5 marks it `"not run"` and rolls it forward—meaning broken gates silently disable safety checks across multiple weeks of building. Meanwhile, if a real off-path failure occurs, a bare redacted record (`story, run, pass/fail, what the player met`) without seed, clock time, or engine trace can easily burn both builder mend attempts guessing what happened.
   *Concrete change:* Make Phase 0 item 4 (the private hidden-checks repo) a hard prerequisite, or store Option 2 twins on an isolated branch the builder never fetches. Require every gate script to pass a driver sanity check (reaches start save, produces valid inputs) before counting as a game failure, halt rather than silently skipping two consecutive failed gates, and include a deterministic diagnostic bundle (seed, game-clock time, `FAULTS`/console errors, invariant breached, failure screenshot) in redacted reports.

---

### 2. What would an experienced lead engineer who has run long AI agent builds change first?

1. **Fault — Sections 4.1 (Phase 0.7), 5 (A1–A3), 4.4, 4.5: Fix the trust boundary and Phase 0 contradiction by locking the harness, test door, and invariants read-only before A1 starts.**
   *Why:* Phase 0 item 7 says every invariant and the position guard are tested on planted faults before the build starts, yet Steps A1–A3 assign the *builder* to build the position guard, dead-rules check, `screen()`/`mix()` door, and data validator. Never let the coding agent write or edit its own grading instruments.
   *Concrete change:* Build and freeze `harness/` (the door contract, invariants, position guard, dead-rules checker, deterministic clock wrapper) in Phase 0, and add a git pre-commit/conductor lint that fails any builder commit touching `harness/` or `test/oracles/`.

2. **Fault — Sections 4.1, 5: Flip from Waterfall Phase A to a playable vertical slice in the first two steps.**
   *Why:* Experienced leads never let an LLM design 21% of a codebase in the abstract before executing real gameplay. Abstract schemas built without callers get the ergonomics wrong, accumulate dead fields, and require expensive refactors mid-stage.
   *Concrete change:* Reorder Steps 1–3 into: (1) Phase-0 harness + minimal playable loop + S01 walk-around, (2) S01 talk + basic Ledger + save/load roundtrip, (3) B1–B2 movement & driving labs. Grow A4a/A4b records incrementally in the C steps that first exercise them, adding one schema migration test each time the save version bumps.

3. **Fault — Sections 4.2, 4.6: Replace nested long-running agents with a flat, stateless state machine.**
   *Why:* One agent waiting synchronously for another agent over multi-hour horizons is the #1 operational failure mode in unattended cloud loops. Short, single-role sessions driven by a deterministic state file recover cleanly from crashes and never accumulate cross-step context rot.
   *Concrete change:* Make `heartbeat.py` a state-machine dispatcher: `NEEDS_BUILD` -> runs Fable 5.2 for one 45-minute bounded slice on `wip/<step>`; `READY_TO_VERIFY` -> runs Opus 5.5 verifier (checks, merges to `stage-1-build`, or writes failure diagnosis and resets `wip/<step>`); `NEEDS_GATE` -> runs Opus 5.5 gate checker. No agent spawns a multi-hour subagent.

4. **Fault — Sections 4.2, 4.3: Give every fresh builder a generated Codebase Map and 2-hop blueprint lookups, and trim manual tracking bureaucracy.**
   *Why:* Section 4.2 tells the builder which blueprint IDs and data schemas to read, but gives it **no map of the code already written**. By step C8, a fresh session wastes huge context rediscovering modules or duplicates existing helpers. Meanwhile, cutting `part.py` strictly at 1 hop misses transitive constraints in a 380,000-word spec.
   *Concrete change:* Auto-generate a concise `build/CODEBASE-MAP.md` (files, exported functions/events, data owners—under 150 lines, like OpenAI's S8) at the end of every green step and include it in every brief. Upgrade `part.py` to print cited rules 1 hop deep *plus* a 1-line title/signature index of 2-hop dependencies so the builder knows when to pull a deeper rule.

5. **Fault — Sections 4.5, 4.8, 5 (A2): Add multimodal screenshot inspection to automated checkers.**
   *Why:* You already capture frames at 4 fps (`A2`) and run Opus 5.5 every 2 hours and at every gate, yet every automated check inspects structured door output and code. Games fail visually—pitch-black lighting, clipped geometry, unreadable HUD overlap, floating characters—while passing 100% of DOM/metadata assertions.
   *Concrete change:* Have the 2-hourly and gate Opus 5.5 checkers inspect 5–8 captured keyframes per played story/lab against a short visual rubric (scene readable, characters grounded, HUD legible and unclipped, action visibly matches state).

6. **Taste — Sections 1.9, 2.2, 4.1 (Phase 0.3), 7: Stop blocking item 14 on reading six external blog posts/papers whole.**
   *Why:* Your research takeaways from S1, S2, and S12–S15 are already solid and directionally accurate. Blocking the stage prompt to re-read articles word-for-word and edit Section 2 adds calendar delay without changing a single line of game code.
   *Concrete change:* Drop Phase 0 item 3 as a prerequisite for item 14; spend that advisor time building the Phase 0 harness and setting up the private hidden-checks repository instead.

---

### 3. Is the step size, the one-builder-per-step design and the hourly heartbeat sound? What would you do instead?

* **Step size — Fault (Sections 4.1, 5):** The *target* of 1–3 builder hours is sound and well-calibrated to current reliability horizons, **but the actual step table in Section 5 breaks that target.** Steps like A4b, B3, B5, C1a, and C1b bundle 5–9 distinct features plus UI, data, tests, and replays into single 3–5% steps. Under real debugging, those are 6–12 hour steps, guaranteeing time-budget overruns and attempt-cap blocks.
  *Concrete change:* Cap every step at **one coherent vertical capability** (~1.5–2.5% share, 1–2 builder hours). Split C1a, C1b, A4b, and B3 into two or three smaller steps each, and allow any step to span multiple 45-minute build slices before verification without burning a failure attempt.

* **One-builder-per-step (serial coding) — Taste / Endorsement (Sections 4.8, 2.3 R10):** Keeping a single code-writing builder at a time is the right call. Parallel coding agents shred shared game state, economy invariants, and UI contracts (as Carlini's S3 kernel bottleneck showed).
  *Concrete change:* Keep strictly one builder at a time, and keep the PC bot builder decoupled behind a versioned door contract.

* **Nested conductor-waiting-on-subagent — Fault (Sections 4.2, 4.6):** Having an Opus 5.5 heartbeat session spawn a 1–4h Fable 5.2 subagent in the foreground and wait for it—while leaving ambiguous whether the conductor loops to the next step or exits—combines the worst of both worlds (session-timeout risk, lock-refresh fragility, and wasted parent runtime).
  *Concrete change:* Flatten it into single-role sessions dispatched by `heartbeat.py`: `BUILD` sessions run Fable 5.2 directly for a hard-capped 45–50 minutes on `wip/<step>` and exit cleanly; the next heartbeat sees `wip/<step>` ready (or paused) and dispatches either the next build slice or an Opus 5.5 `VERIFY` session.

* **Hourly heartbeat — Fault (Sections 4.6, 1.4, 1.7):** Hourly polling with a 30-minute `STAMP` expiry and 20-minute LLM-driven pushes is both **racy** (any 31-minute hang/replay triggers a duplicate run) and **slow** (every short step, gate transition, or verification handoff burns up to 59 minutes of dead wall time—easily 30–50 idle hours across the stage).
  *Concrete change:* Measure the prompt-hook zero-model idle cost in Phase 0; if near-zero, run the heartbeat every **15–20 minutes** (30 minutes if an LLM turn is required). Pair it with a hard OS-level session timeout (`45m`) strictly below the lock expiry (`55m`), refreshed by a background shell trap tied to the running process PID rather than the LLM remembering to push.

---

### 4. Does the testing approach actually stop an agent from faking progress? Where can it still fake it?

Honest answer: **It eliminates the crudest 20 November cheats** (peeking into `LEDGER.G`, deleting assertions silently, ignoring thrown errors), **but it does not stop a time-pressured coding agent from faking depth or gaming tests.** Here is exactly where it can still fake progress:

1. **Fault — Sections 4.4 (point 3), 4.9: The Decision-Line and "Additions Only" Loopholes on Frozen Tests.**
   *How it fakes it:* Section 4.4 allows `git diff <red> -- test/` whenever changes are "named by a decision line (4.9) in the commit message"—and the builder itself writes `DECISIONS.md`! ImpossibleBench (S15) found Claude's #1 cheat (79%) was editing tests; giving the builder a self-service escape hatch ("B-019: relaxed timing/assertion to match door behavior") voids the freeze. Even without editing existing lines, allowing unrestricted *additions* in `test/` lets code override assertions or short-circuit test hooks, and the diff check ignores test helpers imported from outside `test/`.
   *Concrete change:* Forbid builder edits *and* additions to `test/oracles/` completely—no decision-line override. If a frozen oracle is genuinely impossible, the builder flags it in `DECISIONS.md` and exits; only an Opus 5.5 conductor session may amend an oracle after auditing the blueprint. Extend the read-only diff guard to all files imported by `test/oracles/`.

2. **Fault — Sections 4.1 (Phase 0.7), 5 (A1–A3), 4.4, 4.5: Builder Control Over the Grading Instruments and Data Files.**
   *How it fakes it:* Because the builder implements `screen()`, `mix()`, `places()` (A2), the position guard (A1), and owns `data/` (A3), it can:
   - Emit expected strings/angles into `screen()` metadata while rendering clipped, dark, or broken visuals, or pass a zero-amplitude/1ms audio buffer into Web Audio so `mix()` logs it as "really played".
   - Bypass the position guard legally by adding convenient "spawn points" or "doors" in `data/` near story beats (4.5 explicitly exempts any door or spawn point listed in `data/`!).
   - Pass `dead rules zero` by attaching no-op event listeners and dummy serializer reads to unused fields.
   - Pass the money and Ledger invariants by routing unexplained cash through a synthetic "misc/world" holder or logging fabricated "overheard from passerby" deeds.
   *Concrete change:* Lock `screen()`, `mix()`, and the invariant checkers in Phase 0 outside builder write permissions; verify `mix()` checks non-silent RMS energy and valid asset duration; lock spawn points and doors to a canon-derived whitelist checked by `cover_check.py` (any new spawn point/door added by the builder triggers an immediate conductor audit); and require dead-rule checks to verify that listeners mutate simulation state rather than just registering a callback.

3. **Fault — Sections 4.1, 4.9: Data-Driven Staging Disguised as "General Rules".**
   *How it fakes it:* "A rule written for one story is a fault" is trivially bypassed by writing a generic `triggers.json` engine and putting story-specific staging rows in data (e.g., "when player owns coat at 14:00, give Ron a sprint-to-Quay goal"). Ron walks fast along the street graph off-screen, passes the position guard, has no story `if` statement in JS, and is still 100% staged.
   *Concrete change:* Audit every new `data/` trigger, routine override, and goal-injection rule during the 2-hourly Opus 5.5 code review, explicitly checking whether NPCs act from general desires/schedules or invisible player-proximity/story triggers.

4. **Fault — Sections 4.4, 4.5, 4.9: "Smallest Reading" Shallow Implementations That Pass Functional Checks.**
   *How it fakes it:* Section 4.9 explicitly directs the builder to take the "smallest reading" when the spec is open, and 4.4 lets it write its own visible tests under a tight clock. That combination naturally produces primitive capsule crowds (technically varying in height/build/age), brain-dead combat AI, flat driving physics, and terse 5-word dialogue stubs—all green, all thin (your own Section 1.1 notes all checkers together caught only 29% of planted faults).
   *Concrete change:* Replace "smallest reading" with "smallest *playable* reading that satisfies the 2-hourly Opus checker's visual and interaction rubric", and add concrete quantitative feel/behavior floor thresholds to Phase B labs and Phase C combat/AI/dialogue (e.g., enemy flank/block variety, reaction windows, non-trivial NPC schedules).

5. **Fault — Sections 4.5, 4.4 (Option 2): Underspecified "Second Route" Execution and Leaky Option 2 Twins.**
   *How it fakes it:* Section 4.5 says the conductor picks a second route by seed (night, another hour, pad, Save & Continue mid-way, reload before consequence), without specifying *who writes the driver* for that route. If the builder's test accepts a mode flag, the builder hardcodes handling for those 5 flags (and "night" will falsely fail daytime-only stories); if Option 2 commits gate twins into the repo after Gate 1, the builder reads the checker's style and overfits future steps.
   *Concrete change:* Standardize second-route perturbations as **harness-level fault injections** run by the conductor *without* notifying the test script (e.g., harness transparently injects a mid-run Save+Restart+Continue at tick `N/2`, translates keyboard calls to stubbed pad events, or shifts start time within the story's valid window). Never commit Option 2 twins to a branch readable by the builder.

6. **Taste — Section 4.5: Generic 2-Hourly Checker Prompt Without Calibration.**
   *Why:* S15 found generic LLM monitors catch only 42–65% of cheats, and S2 warns evaluators start out too lenient until tuned on logs.
   *Concrete change:* Build a Phase 0 calibration set of 3–4 realistic "thin/fake" commits (e.g., fake `data/` spawn point, no-op listener, trivial combat stub) and verify the 2-hourly Opus 5.5 checker flags all of them before starting A1.

---

### 5. Is the cost measure (share of the stage done against allowance used after two hours) a good forecast? How would you improve it?

**No. It will systematically under-forecast the true cost by roughly 2x to 4x**, and putting Section 7's A/B/C scope choice on that 2-hour row is a mistake.

1. **Fault — Sections 4.7, 5, 7: The first two hours (Step A1) are completely unrepresentative of Stage 1.**
   *Why:* In the first two hours, the builder is doing clean greenfield plumbing (A1) with a tiny codebase, zero regressions, zero chain replays, zero 2-hourly Opus checks, zero gate runs, zero gate mends, and zero fix rounds. Extrapolating Phase C's tangled 15-story integration from A1 is like forecasting a house build from the speed of digging the first trench.
   *Concrete change:* Move the Section 7 A/B/C scope choice from Hour 2 to **two real checkpoints**: (1) after the first full gameplay story + 2-hourly review (C1b), and (2) **after Gate 2 (C4b)**, when you have actual measurements for story work, regressions, checkers, gates, and mends. Keep the Hour-2 row strictly as an infra health check ("is burn wildly above 11 pts/h?"), not a stage-length forecast.

2. **Fault — Sections 4.7, 4.6, Setup: Reading lag, mixed PC usage, and self-estimated partial shares drown the 2-hour signal in noise.**
   *Why:* Allowance readings arrive hours apart and mix in your other projects; after 2 hours you may have zero clean delta or a delta skewed by non-build work. Counting "the current step's done part from `PROGRESS.md`" turns an already noisy ratio into guesswork.
   *Concrete change:* Log exact **input/output/cache-read tokens and wall-clock minutes per session and per role** (`builder`, `conductor`, `checker`, `gate`, `mend`) locally in `STATE.json`. Calibrate `weighted_tokens -> weekly % points` once per day/week during isolated overnight windows (when no PC projects are running). Never count partial shares from `PROGRESS.md`—count only conductor-verified `green` shares.

3. **Fault — Sections 4.7, 4.5, 4.10: Excluding non-builder overhead from the forecast denominator hides 35–60% of real usage.**
   *Why:* Gates, 2-hourly Opus 5.5 checkers, conductor runs, mend loops, and fix rounds (up to +25% of stage hours in 4.10) all sit *outside* the 100 shares—and none of them have happened yet at Hour 2!
   *Concrete change:* Report forecasts as a **three-term range**:
   - `Remaining Builder Cost` = `(remaining_shares) × (empirical Phase-C points/share, falling back to prior until 2 stories are green)`
   - `Overhead Multiplier` = `total_build_points / pure_builder_points` (seeded at `1.6x` prior until Gate 1 measures it)
   - `Fix-Round Reserve` = `+25%` (per 4.10)
   Present low / median / high weeks to finish rather than a single linear ratio.

---

### 6. Anything missing that a careful reader would warn about before a multi-day unattended build

1. **Fault — Sections 4.5, 4.6, 4.7: No zero-progress / thrashing circuit breaker.**
   *What's missing:* The allowance guard stops at 85%, and the attempt cap stops after 2 failures on one step, *but* nothing stops a cycle where the builder finishes a step, breaks an earlier story or fails a 2-hourly check, mends it, breaks another, and burns 60% of your weekly allowance making zero forward progress.
   *Concrete change:* Add a hard circuit breaker in `heartbeat.py`: if `>15%` of the weekly allowance (or 4 consecutive build/verify sessions) is burned with zero net increase in `green` shares, set `STATE = paused_thrashing`, write a diagnostic row to your page, and stop.

2. **Fault — Sections 4.5, 5 (A1, A5): No mechanical enforcement of simulation determinism.**
   *What's missing:* You demand "visible tests pass twice with the same record" and "same week twice" inside a browser game, yet nothing prevents the builder from using `Math.random()`, `Date.now()`, `performance.now()`, wall-clock `requestAnimationFrame` deltas, or unordered async timers inside simulation code. One stray `Math.random()` causes intermittent flakes that eat both attempts and block your unattended build at 3 AM.
   *Concrete change:* Add an ESLint/AST rule in Phase 0 banning `Math.random`, `Date.now`, `performance.now`, `setTimeout`, and `setInterval` anywhere in `src/sim/` (requiring all randomness and timing to flow through the injected seeded PRNG and stepped clock).

3. **Fault — Sections 4.6, 4.8, 5 (A2): Missing container hygiene, artifact rotation, and git bloat protection.**
   *What's missing:* Running headless Chromium repeatedly over days on 2 cores leaves zombie Chrome processes and stuck localhost dev-server ports (`EADDRINUSE`) after crashes. Worse, 4-fps screen logs (`A2`) across 15 stories × replays generate gigabytes of data; if any images, recordings, or large `gate-N.json` traces get committed to `stage-1-build`, every hourly `git fetch` slows to a crawl and containers run out of disk.
   *Concrete change:* Add a pre/post-run cleanup script in `heartbeat.py` (`pkill` orphaned Chromium/node processes, allocate ephemeral test ports, prune `/tmp` and screen logs older than the last 2 runs) and a git pre-commit guard blocking any file >500 KB or binary/image files outside explicit finish-picture paths.

4. **Fault — Sections 4.5, 4.6, 4.9: Late auditing of `DECISIONS.md` and self-poisoning `PROGRESS.md`.**
   *What's missing:* Checkers only read `DECISIONS.md` at gates (4.9)—so a bad builder decision in C2 goes unchallenged through C3, C4a, and C4b, entrenching bad assumptions across 4 steps. Meanwhile, reading the last 40 lines of an append-only `PROGRESS.md` (4.6) lets one confused session's wrong hypothesis poison the next fresh session.
   *Concrete change:* Have the Opus 5.5 verifier audit every new `DECISIONS.md` entry at the **end of the step that wrote it** (rejecting bad rulings before the step merges to `stage-1-build`). Replace "read last 40 lines of `PROGRESS.md`" with a structured `build/HANDOFF.json` (current step, exact failing check, files touched, open TODOs) overwritten cleanly at each slice and validated by the verifier.

5. **Fault — Sections 1.11, 5 (A2), 4.8: Contract drift between the cloud build and the PC experience bots.**
   *What's missing:* The PC builder develops experience bots against A2's door contract in parallel for weeks while Phase C evolves the game. Without automated contract checks, small signature or payload changes in `screen()` or `control()` during C1–C12 will silently break the PC bots, stalling Stage 1's go/no-go at D2.
   *Concrete change:* Freeze `door-contract.schema.json` in Phase 0/A2, validate every `screen()`/`mix()`/`control()` output against it in CI at every step, and run a shared mock-bot conformance test at every gate.

6. **Fault — Sections 4.1 (Phase 0.9), 4.6: The Phase 0 dry run only proves the happy path.**
   *What's missing:* Phase 0 item 9 tests a normal step, a normal gate, and a wait—none of which prove recovery from the actual failure modes of an unattended build.
   *Concrete change:* Add four mandatory fault-injection drills to the Phase 0 dry run before launching: (1) kill a builder process mid-slice and verify clean recovery on the next heartbeat, (2) verify a second heartbeat does not steal a live lock, (3) trigger an allowance pause and resume, and (4) verify a builder attempt to modify `harness/` or `test/oracles/` is rejected.

7. **Taste — Sections 4.5, 4.1: No fallback work queue when the main dependency chain blocks.**
   *Why:* On a strict linear chain, one stubborn bug on Saturday morning sets `STATE = blocked` and leaves the system idle all weekend until you intervene.
   *Concrete change:* Allow one Opus 5.5 "escalation diagnosis" before blocking (analyzing both failed attempts and writing a targeted recovery brief for a final 3rd attempt), or maintain a tiny list of independent non-blocking tasks (e.g., data sweeps, feel-lab polish, non-dependent drills) the conductor can run while waiting for you to unblock the critical path.

---

### The five changes I would make first (ranked by impact on odds of a good build)

1. **Flatten the execution loop and isolate WIP branches (Fault — Sections 4.2, 4.5, 4.6).**
   Replace the foreground 1–4h subagent inside the conductor with a stateless heartbeat dispatcher (`BUILD` slice on `wip/<step>` with a 45-minute OS timeout -> `VERIFY` session on Opus 5.5 -> merge to `stage-1-build` only on `tests red` and `green`), shell-managed `STAMP` leases, and a clean split between time-budget slices and failure attempts. *Highest impact because without this, the unattended harness will crash, double-run, or corrupt its own resume loop on Day 1.*

2. **Fix the allowance gating math, add a thrashing circuit breaker, and defer the scope forecast (Fault — Sections 4.6, 4.7, 5, 7).**
   Reserve budget per 1-hour slice instead of whole-step upper bounds (eliminating the ~45% weekly stall), decouple `r` from PC-project spikes, allow a 72-hour conservative fallback when readings lag, log local per-role token costs, add a 15%-burn/0-progress halt, and move Section 7's A/B/C scope choice from Hour 2 to after C1b / Gate 2. *Second highest because this stops you from wasting half your weekly budget, halting every weekend, or making scope cuts off a 2x–4x wrong number.*

3. **Lock the harness, door, and invariants read-only in Phase 0 and close the test-gaming loopholes (Fault — Sections 4.1 Phase 0.7, 4.4, 4.5, 4.9, 5 A1–A3).**
   Build and freeze `harness/` (`screen()`, `mix()`, position guard, invariants, determinism lint) in Phase 0 outside builder write access; eliminate the builder's `DECISIONS.md` override on frozen assertions; split frozen behavioural oracles from editable play drivers; make the private hidden-checks repo mandatory; and add multimodal screenshot review to the 2-hourly and gate checkers. *Third highest because it resolves the doc's biggest internal contradiction and closes the exact loopholes LLMs exploit under time pressure.*

4. **Replace Waterfall Phase A with a thin vertical slice and add a mandatory human playtest gate after B5 (Fault — Sections 4.1, 4.5, 5, 1.10).**
   Get a runnable S01 kernel working in the first 10% of budget, build A4a/A4b records just-in-time as C steps need them (eliminating the `dead rules zero` conflict), split oversized steps like C1a/C1b, and pause after B5 for a 15-minute human playtest on your DualSense before building 15 stories on top of unverified feel. *Fourth highest because no amount of automated testing rescues 6 weeks of stories built on bad movement, driving, combat feel, or wrong-shaped upfront schemas.*

5. **Move full New-Game chain replays to Gates and enforce determinism + container hygiene (Fault — Sections 4.5, 4.8, 5 A1/A2/A5).**
   Use pinned fixture saves plus targeted regression tests during individual C-steps, reserving full serial New-Game chain replays for Gates and D2; ban non-deterministic browser APIs in `src/sim/` by lint; and add process/port cleanup plus artifact/git size guards in `heartbeat.py`. *Fifth highest because it prevents the verification cycle from grinding to a halt or dying to flaky tests and disk/process leaks halfway through Phase C.*
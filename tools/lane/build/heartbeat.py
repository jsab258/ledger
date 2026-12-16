#!/usr/bin/env python3
"""The conductor's one word (BUILD-METHOD 4.6): wait, gate, review, verify or build.

  python tools/lane/build/heartbeat.py --readings ROWS.json [--repo DIR] [--now ISO] [--json]
  python tools/lane/build/heartbeat.py --state STATE.json --stamp STAMP --readings ROWS.json [--now ISO]
  python tools/lane/build/heartbeat.py --new-state PROMPT.md > STATE.json      the launch state, every step todo
  python tools/lane/build/heartbeat.py --apply-plan PLAN.json --state STATE.json [--now ISO]
      writes each step's "need" and planned "builder" and the "fable" block from the Fable plan into STATE.json (an
      advisor write under the lease, 4.6; the only mode that writes, and only the file given)
  python tools/lane/build/heartbeat.py --selftest
  Trial refs (the dry run, BUILD-METHOD 4.6): --build-ref REF --lease-ref REF, or the environment variables
  LEDGER_BUILD_REF and LEDGER_LEASE_REF (the options win). A trial names both, and neither may be stage-1-build or
  stage-1-lease, so a trial never reads the real state or claims the real lease (exit 2, nothing read).

It fetches origin's stage-1-build and stage-1-lease (each on its own, so one missing ref never hides the other), reads build/STATE.json and build/STAMP from them (or the
files given), and the readings the session read from his page (ROWS.json: the rows of the reports collection,
each {"at", "text"}; a reading is a row whose text holds "Allowance: N%", marked build only when it also holds
"build only since the last reading: yes"). The first line printed is the word; lines after it starting "row:"
are rows for his page (each with a key the session uses to write it at most once a day). Nothing is written (--apply-plan aside).

The words, first match wins (4.6): wait (no state or no lease ref; a live lease; state done, blocked with an
empty side list, or waiting for a reading; the allowance rule says no; the thrashing breaker tripped; the wait
for his lab notes; a gate waiting for its twins); gate; review; verify; build; wait.

STATE.json (made at launch, kept by the sessions): {"state": "running" | "done" | "blocked" | "waiting for a
reading", "steps": [{"id", "share", "planned_hours", "status": todo | red | building | ready | verifying | green |
"attempt failed" | escalated | "set aside" | blocked | "oracle flagged", "attempts", "slices", "slices_left",
"builder_minutes"}], "gates": [{"n", "after", "state": pending | "under way" | "waiting for twins" | done | "not
run", "opened"}], "sessions": [{"role", "step", "start", "end", "minutes"}], "reviews": [{"at_builder_minutes"}],
"failure_events": [{"at", "what"}], "progress": [{"at", "step"}], "side_list": [...], "harness_due": [{"piece",
"before"}], "lab_notes": {"page_up": time, "arrived": bool}, "unclean_stops": [{"run", "role", "step", "claimed",
"found", "by", "lease", "checkpoints_since_handoff", "console_errors"}], "blocks_cleared": [{"step", "at", "why"}],
"week_ceiling": {"percent", "week_from", "words", "set_at", "source"}}.

The week's ceiling (8 Dec 2026, TOOLS-B4). The allowance rule stops at 85 (P + r < 85). STATE.json's
"week_ceiling" puts another number in its place for one week, and is written only from his own words: "words"
quotes him (the number must appear in them), "source" says where he said it (his page's row and time, or the
DECISIONS.md line), "set_at" when it was written, "week_from" the Monday 13:00 reset of the week it is for (left
out: the reset before set_at). heartbeat.py honours it only while week_from is the current week's reset, so it
lapses at the next Monday reset with nothing to clear. A percent outside 1 to 100, no words, words without the
number, or a week_from that is not a Monday 13:00 reset: the field is ignored, 85 holds, and the why says so. The
fallback (readings over 24 hours old) keeps its 75, or his ceiling when that is lower. The Fable line (95) is not
touched by it.

Unclean stops (4.6). A stamp neither live nor stopped (dead: not refreshed for 12 minutes; expired: claimed 85
minutes ago or more) is an unclean stop of the run, role and step it names. Until STATE.json holds that run in
unclean_stops, heartbeat.py counts it as if it did (and an unclean build as one of its attempt's slices) and prints
it on an "unclean:" line, so the session that takes the lease writes it there first. Three unclean stops in a row
on one step (none of that step's sessions ending cleanly between them, and no blocks_cleared entry for it after
them) block the build: wait, with a row naming the step, the roles and the last console errors recorded, unless
the side list has a task, which then runs alone. The advisor clears it with a blocks_cleared entry and a line in
DECISIONS.md. Output: the word, then "why:", "step:" (what the session claims the lease for), on build a
"builder:" line, any "unclean:" line and any "row:" lines.

The builder (8 Dec 2026, FABLE-PLAN-1, his yes 1A and 2A). On build, a line "builder: fable, Claude Fable 5.2 (why)"
or "builder: opus, Claude Opus 5.5 (why)"; the session starts its builder on that model at maximum effort. The
Fable meter never makes the word wait: the line is worked out after the word, and only ever names a model.
PF, the projected Fable meter = the newest Fable reading since the reset (from the rows, or STATE.json's
fable.last_reading, which outlives the 40 rows a firing reads) + the Fable builder hours since it x f.
Fable builder hours: the spans of build sessions whose builder was Fable (the session line's "builder", else its
model text), set-up included, plus each unclean build stop from its claim to its last refresh, at most 80 minutes,
unless its step is a trial step or its attempt is recorded as Opus (a dead slice writes no session line; review
must-fix 1). Spans are longer than builder minutes: that is the safe side while f is the estimate; once f is
measured on the same spans the two roughly cancel, so the projection is then about right, not high. f: measured over two Fable readings in one week with
at least one Fable builder hour between them (newest first, intervals not overlapping; a meter that did not rise
over a Fable hour is a misreading and not measured); with fewer than two measured, the higher of the newest and
STATE.json's fable.f (the plan's estimate 7.0); raised by half when no Fable reading is under 24 hours old. No Fable
reading since the reset: PF from 0 at the reset. One slice is the lease's hard limit, 80 minutes, at f.
The line also names the attempt's model ("attempt fable" or "attempt opus"), the model before the guard, which the
build session writes into attempt_builder on an attempt's first slice: a slice the guard turned to Opus does not
lock its attempt on Opus. A side task with no "builder" is Fable, under the guard (4.8's default builder). An error
in working the line out falls back to Opus, the safe side, with the error named; it never stops the word.
Per step, STATE.json's "builder" (written by --apply-plan from the plan): "fable"; "opus, trial" (A2 and A3, every
attempt, no rescue); "opus, second trial, fable rescue" (B7 and C2c); "opus, fable rescue". In this order:
  1. a trial step (A2, A3): opus;
  2. the attempt's model is fixed when it starts (the step's "attempt_builder", written by the build session on an
     attempt's first slice): an attempt begun on opus stays opus; one begun on fable stays fable, but for the guard;
  3. a new attempt: a volume step before STATE.json's trial entry says "opus enough": fable (4.8); planned fable:
     fable; an opus step whose last attempt failed on opus: fable (rescue) if PF + the attempt (its step's planned
     hours at the top of its range, at least one slice) x f stays under the line; a first-of-its-kind step planned
     on opus, outside the second trial: fable (spare) if PF + its hours + the week's Fable steps left + the reserve
     stays under the line; else opus;
  4. the guard: fable only while PF + one slice stays under the line (95); else opus, with PF named.

The Flash builder (8 Dec 2026, his pick A of 20:33, the mixed week; RULINGS 8 Dec, AI spend; ACCT2-NIGHT-5 job M).
With a "flash" block in STATE.json, the builder: line may name "flash, DeepSeek V4.1 Flash (deepseek-flash)"; the
session then starts the builder as build.md's claude -p command pointed at DeepSeek, not as a subagent. Without the
block nothing changes. The rule, worked out after the Claude line above:
  a. only a step of STATE.json's steps at or after A4a in their order, not green, whose "builder" does not say
     "trial" (A2, A3, B7 and C2c keep theirs); side tasks keep the Claude line;
  b. an attempt already begun on Flash (attempt_builder) stays Flash; one begun on Fable or Opus stays Claude;
  c. a new attempt is Flash if it is the step's first or second (FLASH_ATTEMPTS; the second carries the checker's
     failure note in HANDOFF); after two failed Flash attempts the third and last attempt is Opus, and whenever
     Flash is skipped (not available, the cap) such a step builds on Opus too: his pick of 9 Dec 21:29, never Fable
     on a functional step. An attempt already begun on Fable or Opus keeps its builder (A6's second attempt, 9 Dec);
  d. the cap: the block's cap_dollars is a weekly cap set only from his words (cap_words must quote him and hold
     the number; cap_week_from, if given, must be the current week's Monday 13:00 reset, else the cap has lapsed);
     with no valid cap Flash is never used. The week's spend is the sum of the block's slices since the reset; if
     it plus one slice (the dearest Flash slice since the reset, or US$1.00 before one is recorded) would pass the
     cap, Flash is skipped and Opus builds (c), the line saying so. A skipped slice of a Flash attempt keeps
     the attempt word flash.
STATE.json's "flash": {"model": "deepseek-flash", "from_step": "A4a", "rescue", "cap_dollars", "cap_words",
"cap_source", "cap_week_from" (optional), "week_from", "week_dollars", "slices": [{"run", "step", "at", "window",
"tokens": {"fresh_input", "cache_read", "cache_write", "output"}, "dollars"}]}. tools/lane/build/flash_cost.py prices
a slice from the claude -p JSON output and writes it there. A Flash build session is never Fable time.
"""
import datetime as dt, json, os, re, subprocess, sys
from zoneinfo import ZoneInfo

ZURICH = ZoneInfo("Europe/Zurich")
LIVE_REFRESH_MIN, EXPIRE_MIN = 12, 85  # 8 Dec 2026: the hard limit 80 minutes after the claim (BUILD-TOOLS-2)
HARD_MIN = 80
FABLE_LINE, FABLE_RESERVE, FABLE_F = 95.0, 15.0, 7.0  # his Fable line (RULINGS 8 Dec); the plan's reserve and estimate
SECOND_TRIAL = ("B7", "C2c")  # his yes 2A, 8 Dec: Opus builds them, each with a Fable rescue
MODEL = {"fable": "Claude Fable 5.2", "opus": "Claude Opus 5.5", "flash": "DeepSeek V4.1 Flash (deepseek-flash)"}
NOBUILD_PREFIXES = ("no ready-made start", "preflight failed", "flash builder not available")  # clean exits that build nothing (REVIEW-LANDING-1 finding 2)
FLASH_ATTEMPTS = 2  # his pick of 9 Dec 21:29: Flash gets a second attempt with the checker's note, then Opus
COST_STOP = 2.0  # his word of 15 Dec 07:39 on C5b ("All night on c5b, half the fable allowance and still not done?"): a step past twice its planned top hours starts no new attempt until he says yes (cost_ok)
NOBUILD_BREAK = 2  # two in a row on one step: wait, a row, the advisor clears it
FLASH_FROM, FLASH_SLICE_DEFAULT = "A4a", 1.0  # his pick A: Flash from A4a on; US$ a slice before one is recorded (trial 2: about 0.2 to 0.4; chosen high, the safe side)
_FLASH_CAP_CHECK = True  # the selftest turns it off once, as its planted fault
R_DEFAULT, CEILING, FALLBACK_CEILING = 12.0, 85.0, 75.0
FRESH_H, FALLBACK_MAX_H = 24, 96
REVIEW_EVERY_MIN, BREAKER_EVENTS, WAIT_H = 120, 3, 24
UNCLEAN_IN_A_ROW = 3
WORK_ROLES = ("build", "verify", "review", "gate")
REAL_BUILD, REAL_LEASE = "stage-1-build", "stage-1-lease"
_COUNT_UNCLEAN = True  # the selftest turns it off once, as its planted fault
_COUNT_UNCLEAN_FABLE = True  # likewise for the unclean builds in the Fable meter
# Builder progress (advisor, 16 Dec 2026, after the lost night of 15 to 16 Dec: four build sessions held their lease all
# night and never reached their builder): main sets this to f(step, since_iso, until_iso) -> the number of commits on
# the step's branch touching the builder's code (src, data, test, content) in that span, or None when unknown.
_BUILDER_COMMITS = None
BUILDER_PATHS = ["src", "data", "test", "content"]
_HONOUR_WEEK_CEILING = True  # the selftest turns it off once, as its planted fault


def t(s):
    d = dt.datetime.fromisoformat(s.replace("Z", "+00:00"))
    return d if d.tzinfo else d.replace(tzinfo=ZURICH)


def last_reset(now):
    """The weekly allowance reset: Monday 13:00 Europe/Zurich, worked out with the time zone."""
    z = now.astimezone(ZURICH)
    monday = (z - dt.timedelta(days=z.weekday())).replace(hour=13, minute=0, second=0, microsecond=0)
    return monday if monday <= z else monday - dt.timedelta(days=7)


def readings_from_rows(rows):
    """The readings in the rows of his page (the parsing and the source are readings.py's)."""
    import readings
    return readings.parse(rows)


def session_hours(state, since, until):
    h = 0.0
    for s in state.get("sessions", []):
        if not s.get("start"):
            continue
        a = t(s["start"])
        b = t(s["end"]) if s.get("end") else a + dt.timedelta(minutes=s.get("minutes", 0))
        lo, hi = max(a, since), min(b, until)
        if hi > lo:
            h += (hi - lo).total_seconds() / 3600
    return h


def burn_rate(state, counted):
    """r: the newest build-only interval's rate (ends in a build-only reading, at least two session hours),
    capped at 12 unless the two newest intervals are both above 12; 12 until one is measured."""
    rates = []
    for i, cur in enumerate(counted):
        if i == 0 or not cur["build_only"]:
            continue
        prev = counted[i - 1]
        if cur.get("since") is not None:  # "build only since HH:MM": the stretch from the reading at that time
            starts = [r for r in counted[:i] if r["at"] <= cur["since"] + dt.timedelta(minutes=1)]
            if not starts:
                continue
            prev = starts[-1]
        hrs = session_hours(state, prev["at"], cur["at"])
        if hrs >= 2:
            rates.append((cur["percent"] - prev["percent"]) / hrs)
    if not rates:
        # advisor, 10 Dec: his PC's reading rows never carry a build-only mark, so r stayed at 12 an hour and the
        # build stopped at 73% (73 + 12 = 85). Without a build-only interval, r is the whole account's rate over
        # the newest stretch of at least four session hours since the reset: all use counted (the advisor's and his
        # own), so it never understates the build's; still capped at 12.
        for j in range(len(counted) - 2, -1, -1):
            hrs = session_hours(state, counted[j]["at"], counted[-1]["at"])
            if hrs >= 4:
                rate = max(0.0, (counted[-1]["percent"] - counted[j]["percent"]) / hrs)
                return min(rate, R_DEFAULT), "all use over the newest %.1f session hours (no build-only mark)" % hrs
        return R_DEFAULT, "no build-only interval measured yet"
    if len(rates) >= 2 and rates[-1] > R_DEFAULT and rates[-2] > R_DEFAULT:
        return rates[-1], "two build-only intervals in a row above 12"
    return min(rates[-1], R_DEFAULT), "newest build-only interval"


def week_ceiling(state, now):
    """(ceiling, note): his ceiling for the current week from STATE.json's week_ceiling, else 85. The note is empty
    when there is no field, and names the field's week, or why it was ignored, when there is one."""
    wc = (state or {}).get("week_ceiling")
    if not wc or not _HONOUR_WEEK_CEILING:
        return CEILING, ""
    reset = last_reset(now)
    try:
        pct = wc.get("percent")
        if isinstance(pct, bool) or not isinstance(pct, (int, float)) or not 1 <= pct <= 100:
            return CEILING, "week_ceiling ignored: percent %r is not a number from 1 to 100" % (pct,)
        words = str(wc.get("words") or "").strip()
        if not words:
            return CEILING, "week_ceiling ignored: no words of his"
        num = ("%g" % pct)
        if not re.search(r"(?<![\d.])%s(?!\d|\.\d)" % re.escape(num), words):
            return CEILING, "week_ceiling ignored: %s is not in his words" % num
        if wc.get("week_from"):
            wf = t(wc["week_from"])
            if last_reset(wf) != wf:
                return CEILING, "week_ceiling ignored: week_from %s is not a Monday 13:00 reset" % wc["week_from"]
        elif wc.get("set_at"):
            wf = last_reset(t(wc["set_at"]))
        else:
            return CEILING, "week_ceiling ignored: neither week_from nor set_at"
    except (AttributeError, TypeError, ValueError) as e:
        return CEILING, "week_ceiling ignored: %s" % e
    if wf != reset:
        return CEILING, "week_ceiling for the week from %s has lapsed or not begun" % wf.astimezone(ZURICH).isoformat(timespec="minutes")
    return float(pct), "his ceiling for the week from %s" % wf.astimezone(ZURICH).isoformat(timespec="minutes")


def allowance(state, readings, now):
    """(ok, why, rows)."""
    reset = last_reset(now)
    ceiling, cnote = week_ceiling(state, now)
    cnote = "; " + cnote if cnote else ""
    fallback = min(FALLBACK_CEILING, ceiling)
    counted = [r for r in readings if r["at"] >= reset and r["at"] <= now]
    newest_any = max((r for r in readings if r["at"] <= now), key=lambda r: r["at"], default=None)
    age_h = (now - newest_any["at"]).total_seconds() / 3600 if newest_any else None
    if newest_any is None or age_h > FRESH_H:
        if newest_any is not None and age_h > FALLBACK_MAX_H:
            return False, "the newest reading is %.0f hours old (over 96): waiting for a reading" % age_h, [
                ("waiting-for-reading-%s" % now.astimezone(ZURICH).date(), "Build row. Waiting for an allowance reading: the newest is %.0f hours old." % age_h)]
        base = counted[-1] if counted else None
        p0, since = (base["percent"], base["at"]) if base else (0.0, reset)
        P = p0 + session_hours(state, since, now) * R_DEFAULT
        ok = P + R_DEFAULT < fallback
        return ok, "fallback (newest reading %s): P %.1f, P + 12 %s %g%s" % ("none" if newest_any is None else "%.0f h old" % age_h, P, "<" if ok else ">=", fallback, cnote), []
    if not counted:
        return False, "no reading since the reset of %s; the newest is %.0f hours old" % (reset.isoformat(), age_h), []
    r, why_r = burn_rate(state, counted)
    base = counted[-1]
    P = base["percent"] + session_hours(state, base["at"], now) * r
    ok = P + r < ceiling
    return ok, "P %.1f (reading %.0f%% + session hours x r %.1f, %s), P + r %s %g%s" % (P, base["percent"], r, why_r, "<" if ok else ">=", ceiling, cnote), []


def fable_from_rows(rows):
    """The Fable readings in the rows of his page (readings.py parses them)."""
    import readings
    return readings.parse_fable(rows)


def session_builder(s):
    """"fable" or "opus" for a build session's builder, from its "builder", else its model text; None otherwise."""
    if s.get("role") != "build":
        return None
    b = str(s.get("builder") or "").lower()
    if b.startswith("flash"):
        return "flash"
    if b.startswith(("fable", "opus")):
        return b.split(",")[0].split()[0]
    text = str(s.get("builder_model") or "")
    if not text:
        m = re.search(r"builder[^;]*", str(s.get("model") or ""), re.I)
        text = m.group(0) if m else ""
    return "fable" if "fable" in text.lower() else ("opus" if "opus" in text.lower() else None)


def fable_hours(state, since, until, extra=None):
    """Fable builder hours between two times: the spans of build sessions with a Fable builder, plus any Fable
    stretch the "fable" block lists in "extra" (a scout: {"start", "end", "what"})."""
    spans = [s for s in state.get("sessions", []) if session_builder(s) == "fable"]
    spans += [x for x in ((state.get("fable") or {}).get("extra") or []) if x.get("start") and x.get("end")]
    if _COUNT_UNCLEAN_FABLE:
        spans += unclean_fable_spans(state)
    return session_hours({"sessions": spans}, since, until)


def unclean_fable_spans(state):
    """Unclean build stops counted as Fable time (review must-fix 1): from the claim to the last refresh, at most the
    hard limit; left out for a trial step, an attempt recorded as Opus, or a run a session line already holds."""
    runs = {s.get("run") for s in state.get("sessions", []) if s.get("run")}
    out = []
    for u in state.get("unclean_stops", []):
        if u.get("role") != "build" or not u.get("claimed") or u.get("run") in runs:
            continue
        entry = step_entry(state, u.get("step")) or {}
        planned = planned_builder(entry) if entry else "fable"
        ab = entry.get("attempt_builder") or {}
        if ("trial" in planned and "second" not in planned) or (ab.get("attempt") == int(entry.get("attempts") or 1) and ab.get("builder") in ("opus", "flash")):
            continue
        a = t(u["claimed"])
        b = min(t(u["refreshed"]) if u.get("refreshed") else a + dt.timedelta(minutes=HARD_MIN), a + dt.timedelta(minutes=HARD_MIN))
        out.append({"start": a.isoformat(), "end": b.isoformat()})
    return out


def fable_rate(state, fable, now):
    """(f, why): the Fable points a Fable builder hour (the module's note)."""
    base = float((state.get("fable") or {}).get("f") or FABLE_F)
    rates = []
    i = len(fable) - 1
    while i >= 1:
        week = last_reset(fable[i]["at"])
        js = [j for j in range(i) if fable[j]["at"] >= week and fable_hours(state, fable[j]["at"], fable[i]["at"]) >= 1]
        if not js:
            i -= 1
            continue
        j = max(js)
        rise = fable[i]["percent"] - fable[j]["percent"]
        if rise > 0:
            rates.append(rise / fable_hours(state, fable[j]["at"], fable[i]["at"]))
        i = j
    if len(rates) >= 2:
        f, why = rates[0], "measured, the newest of %d intervals" % len(rates)
    elif rates:
        f, why = max(rates[0], base), "one interval measured (%.1f), the higher of it and %.1f" % (rates[0], base)
    else:
        f, why = base, "no interval measured, the plan's estimate"
    newest = max((x["at"] for x in fable if x["at"] <= now), default=None)
    if newest is None or (now - newest).total_seconds() > FRESH_H * 3600:
        f, why = f * 1.5, why + "; raised by half, no Fable reading under 24 hours old"
    return f, why


def fable_projection(state, fable, now):
    """(PF, f, why): the projected Fable meter."""
    fable = [x for x in fable if x["at"] <= now]
    lr = (state.get("fable") or {}).get("last_reading") or {}
    if lr.get("at") and lr.get("percent") is not None:
        kept = {"id": "STATE.json fable.last_reading", "at": t(lr["at"]), "percent": float(lr["percent"])}
        if kept["at"] <= now and not any(abs((x["at"] - kept["at"]).total_seconds()) < 60 for x in fable):
            fable = sorted(fable + [kept], key=lambda x: x["at"])
    f, why = fable_rate(state, fable, now)
    reset = last_reset(now)
    counted = [x for x in fable if x["at"] >= reset]
    p0, since = (counted[-1]["percent"], counted[-1]["at"]) if counted else (0.0, reset)
    pf = p0 + fable_hours(state, since, now) * f
    base = "reading %.0f%% at %s" % (p0, since.astimezone(ZURICH).isoformat(timespec="minutes")) if counted else "no Fable reading since the reset: 0%"
    return pf, f, "%s + %.2f Fable builder hours x f %.1f (%s)" % (base, fable_hours(state, since, now), f, why)


def step_entry(state, step_id):
    """The step (or side task) STATE.json holds for STEP; a finding's mend (STEP-fN) falls back on its step."""
    for s in (state or {}).get("steps", []) + (state or {}).get("side_list", []):
        if s.get("id") == step_id:
            return s
    m = re.match(r"([A-D]\d+[a-z]?)-f\d+$", step_id or "")
    if m:
        base = step_entry(state, m.group(1))
        return {"id": step_id, "builder": (base or {}).get("builder"), "mark": (base or {}).get("mark"),
                "planned_hours": (base or {}).get("planned_hours")} if base else None
    return None


def planned_builder(entry):
    """The step's planned builder: its "builder" field, else from its mark (4.8 before the plan)."""
    b = str(entry.get("builder") or "").strip().lower()
    if b:
        return b
    mark = str(entry.get("mark") or "").lower()
    if "trial" in mark:
        return "opus, trial"
    if mark.startswith("volume"):
        return "opus, fable rescue"
    return "fable"


def top_hours(entry):
    ph = entry.get("planned_hours") or [0, 0]
    return max(float(ph[-1] or 0), HARD_MIN / 60.0)


def cost_stop(state, entry):
    """None, or why a new attempt on this step waits: attempt 2 or later, not begun (no slice yet), and the step's
    builder minutes at or past COST_STOP times its planned top hours (or past his cost_ok minutes for it)."""
    if int(entry.get("attempts") or 1) < 2 or entry.get("slices"):
        return None
    # Claude builder minutes only (amended 15 Dec 2026 by the advisor, after the fairness review and his words of 12:32:
    # Flash's minutes cost DeepSeek cents and have their own dollar cap, so they must not stop a Flash attempt)
    flash_min = sum(float(x.get("minutes") or 0) for x in state.get("sessions", [])
                    if x.get("role") == "build" and x.get("step") == entry.get("id") and "flash" in str(x.get("builder") or "").lower())
    used = max(0.0, float(entry.get("builder_minutes") or 0) - flash_min)
    cap = COST_STOP * top_hours(entry) * 60
    ok = (state.get("cost_ok") or {}).get(entry.get("id")) or {}
    cap = max(cap, float(ok.get("minutes") or 0))
    if used < cap:
        return None
    return "cost stop: %s has used %.1f h of Claude builder time against a planned top of %.1f h, so attempt %d waits for his yes (cost_ok)" % (
        entry.get("id"), used / 60.0, top_hours(entry), int(entry.get("attempts") or 1))


def trial_verdict(state):
    """STATE.json's trial entry (4.8, written by the verifier at A4 green): "opus enough", "fable leads" or None."""
    tr = state.get("trial")
    if isinstance(tr, dict):
        tr = tr.get("verdict") or tr.get("outcome") or tr.get("result") or json.dumps(tr)
    text = str(tr or "").lower()
    return "opus enough" if "opus enough" in text else ("fable leads" if "fable leads" in text else None)


def flash_cap(state, now):
    """(cap or None, why): the weekly DeepSeek cap from his words (rule d)."""
    fb = state.get("flash") or {}
    cap = fb.get("cap_dollars")
    if isinstance(cap, bool) or not isinstance(cap, (int, float)) or cap <= 0:
        return None, "no weekly DeepSeek cap in STATE.json's flash block"
    words = str(fb.get("cap_words") or "").strip()
    num = "%g" % cap
    if not words or not re.search(r"(?<![\d.])%s(?!\d|\.\d)" % re.escape(num), words):
        return None, "the weekly DeepSeek cap US$%s is not in his words (cap_words)" % num
    if fb.get("cap_week_from") and t(fb["cap_week_from"]) != last_reset(now):
        return None, "the weekly DeepSeek cap was set for the week from %s and has lapsed" % fb["cap_week_from"]
    return float(cap), "cap US$%s" % num


def flash_spend(state, now):
    """(spent, one_slice, n): the week's DeepSeek dollars from the flash block's slices since the reset."""
    reset = last_reset(now)
    week = [x for x in (state.get("flash") or {}).get("slices", []) if x.get("at") and reset <= t(x["at"]) <= now]
    dollars = [float(x.get("dollars") or 0) for x in week]
    priced = {x.get("run") for x in (state.get("flash") or {}).get("slices", []) if x.get("run")}
    for r in unpriced_flash_runs(state, reset, now, priced):  # REVIEW-LANDING-1 finding 3b and 3c: spend never recorded
        dollars.append(FLASH_SLICE_DEFAULT)
    return sum(dollars), (max(dollars) if dollars else FLASH_SLICE_DEFAULT), len(dollars)


def unpriced_flash_runs(state, since, until, priced):
    """Runs this week that spent DeepSeek money flash_cost.py never priced: a Flash build session line (also one that
    ended "Flash builder not available", which may have spent before DeepSeek refused) or an unclean build stop on an
    attempt recorded as Flash, whose run has no slice in the flash block. Each is counted at FLASH_SLICE_DEFAULT."""
    out, seen = [], set()
    for x in state.get("sessions", []):
        if x.get("role") != "build" or not x.get("start") or not (since <= t(x["start"]) <= until):
            continue
        flashy = session_builder(x) == "flash" or str(x.get("did") or "").strip().lower().startswith("flash builder not available")
        # 16 Dec 2026 (the fairness audit): a session whose builder never started spent nothing at DeepSeek
        never = str(x.get("status") or "").strip().lower() in ("builder not started",) or \
            str(x.get("note") or "").strip().lower().startswith(("preflight failed", "no slice run"))
        if flashy and not never and x.get("run") not in priced:
            out.append(x.get("run")); seen.add(x.get("run"))
    for u in state.get("unclean_stops", []):
        if u.get("role") != "build" or not u.get("claimed") or u.get("run") in priced or u.get("run") in seen:
            continue
        if not (since <= t(u["claimed"]) <= until):
            continue
        entry = step_entry(state, u.get("step")) or {}
        ab = entry.get("attempt_builder") or {}
        if ab.get("builder") == "flash":
            # 16 Dec 2026 (the fairness audit): a stop that never reached its builder spent nothing at DeepSeek
            n = u.get("builder_commits")
            if n is None and u.get("count_slice") is not False and _BUILDER_COMMITS:
                upto = (t(u["claimed"]) + dt.timedelta(minutes=EXPIRE_MIN)).isoformat()
                n = _BUILDER_COMMITS(u.get("step"), u["claimed"], upto)
            if u.get("count_slice") is False or n == 0:
                continue
            out.append(u.get("run"))
    return out


def flash_unavailable(state, now):
    """The newest build session this week that ended "Flash builder not available", while it still counts; None
    otherwise. Amended 15 Dec 2026 by the advisor (the fairness review: one failed call benched Flash for the week,
    a rule no Claude builder has): one such session skips Flash for the next slice only (within 90 minutes of it);
    two in a row, with no Flash slice between them, set Flash aside for the week, so a refused key or an empty
    balance still does not repeat every hour (REVIEW-LANDING-1 finding 2). The advisor's available_again, if later,
    clears either."""
    reset = last_reset(now)
    na = lambda x: str(x.get("did") or "").strip().lower().startswith("flash builder not available")
    builds = sorted([x for x in state.get("sessions", []) if x.get("role") == "build" and x.get("start") and reset <= t(x["start"]) <= now],
                    key=lambda x: t(x["start"]))
    hits = [x for x in builds if na(x)]
    if not hits:
        return None
    last = hits[-1]
    again = (state.get("flash") or {}).get("available_again")
    if again and t(again) > t(last["start"]):
        return None
    before = [x for x in builds[:builds.index(last)] if na(x) or "flash" in str(x.get("builder") or "").lower()]
    if before and na(before[-1]):
        return last
    return last if (now - t(last["start"])).total_seconds() <= 90 * 60 else None


def nobuild_run(state, step):
    """The newest unbroken run of build sessions on a step that ended without building (NOBUILD_PREFIXES), newest
    last; a build session on the step that built anything, or the advisor's clearing (blocks_cleared) after the
    newest, breaks it."""
    run = []
    for x in reversed(state.get("sessions", [])):
        if x.get("role") != "build" or x.get("step") != step:
            continue
        if str(x.get("did") or "").strip().lower().startswith(NOBUILD_PREFIXES):
            run.append(x)
        else:
            break
    run.reverse()
    if run:
        newest = t(run[-1].get("end") or run[-1].get("start"))
        if any(c.get("step") == step and c.get("at") and t(c["at"]) > newest for c in state.get("blocks_cleared", [])):
            return []
    return run


def look_steps(state):
    """The look and feel steps (the flash block's look_steps; skip_steps, its name before 10 Dec, still read)."""
    fb = state.get("flash") or {}
    return set(fb.get("look_steps") or fb.get("skip_steps") or [])


def flash_step(state, entry):
    """True for a functional step Flash applies to: from the flash block's from_step on, not green, not a trial,
    look and feel steps included since his pick A of 10 Dec 16:08 (Flash twice, then Fable as the last resort,
    after the blind C5 comparison). His pick of 9 Dec 21:29: a functional step is never built on Fable."""
    fb = state.get("flash")
    if not fb or not entry or entry.get("status") == "green" or "trial" in planned_builder(entry):
        return False
    ids = [s.get("id") for s in state.get("steps", [])]
    first = fb.get("from_step") or FLASH_FROM
    return entry.get("id") in ids and first in ids and ids.index(entry["id"]) >= ids.index(first)


def flash_choice(state, step_id, now):
    """(use, why, started): use None when Flash does not apply (the Claude line stands as it is); True for Flash;
    False when Flash applied but was skipped (why says so). started: this attempt began on Flash."""
    fb = state.get("flash")
    if not fb:
        return None, "", False
    entry = step_entry(state, step_id)
    ids = [s.get("id") for s in state.get("steps", [])]
    first = fb.get("from_step") or FLASH_FROM
    if not entry or entry.get("id") not in ids or first not in ids or ids.index(entry["id"]) < ids.index(first):
        return None, "", False
    if entry.get("status") == "green" or "trial" in planned_builder(entry):
        return None, "", False
    attempt = int(entry.get("attempts") or 1)
    ab = entry.get("attempt_builder") or {}
    started = ab.get("builder") if ab.get("attempt") == attempt else None
    if started in ("fable", "opus"):
        return None, "", False
    if started != "flash" and attempt > FLASH_ATTEMPTS:
        return None, "", False
    gone = flash_unavailable(state, now)
    if gone:
        return False, "Flash skipped: the Flash builder was not available at %s this week (%s); the advisor clears it" % (gone.get("run"), str(gone.get("did"))[:120]), started == "flash"
    cap, cwhy = flash_cap(state, now)
    if cap is None:
        return False, "Flash skipped: " + cwhy, started == "flash"
    spent, one, n = flash_spend(state, now)
    if _FLASH_CAP_CHECK and spent + one > cap:
        return False, "Flash skipped: the week's DeepSeek US$%.2f (%d slice%s) + one slice US$%.2f would pass the %s" % (spent, n, "" if n == 1 else "s", one, cwhy), started == "flash"
    lead = "this attempt began on Flash" if started == "flash" else ("first attempt on Flash (his pick A, 8 Dec)" if attempt == 1 else "second attempt on Flash with the checker's failures in HANDOFF (his pick of 9 Dec 21:29)")
    return True, "%s; the week's DeepSeek US$%.2f + one slice US$%.2f within the %s" % (lead, spent, one, cwhy), started == "flash"


def choose_builder(state, step_id, fable, now):
    """{"builder", "model", "why", "PF", "f"}: the builder for this slice (the module's note). Never a wait."""
    res = _choose_claude(state, step_id, fable, now)
    use, why, started = flash_choice(state, step_id, now)
    if use is not True:
        entry = step_entry(state, step_id) or {}
        attempt = int(entry.get("attempts") or 1)
        ab = entry.get("attempt_builder") or {}
        began = ab.get("builder") if ab.get("attempt") == attempt else None
        if flash_step(state, entry) and began not in ("fable", "opus") and (use is False or attempt > FLASH_ATTEMPTS):
            lead = why + "; " if use is False else "after %d failed Flash attempts, " % FLASH_ATTEMPTS
            if entry.get("id") in look_steps(state):  # his pick A of 10 Dec 16:08: a look step's last resort is Fable
                lf = (state.get("flash") or {}).get("look_fallback") or {}
                if lf.get("builder") == "opus" and lf.get("until") and now < t(lf["until"]):
                    # his pick A of 15 Dec 08:17, for the weekly limit: until the next reset the last resort is Opus
                    return dict(res, builder="opus", model=MODEL["opus"], attempt="flash" if started else "opus",
                                why=lead + "Opus (his pick A of 15 Dec 08:17: this week a look step's last resort is Opus, not Fable, for the weekly limit)")
                return dict(res, builder="fable", model=MODEL["fable"], attempt="flash" if started else "fable",
                            why=lead + "Fable (his pick of 10 Dec 16:08: look steps Flash first, Fable as the last resort)")
            # his pick of 9 Dec 21:29: Flash's two attempts, then Opus; never Fable on a functional step
            return dict(res, builder="opus", model=MODEL["opus"], attempt="flash" if started else "opus",
                        why=lead + "Opus (his pick of 9 Dec 21:29: never Fable on a functional step)")
    if use is None:
        return res
    if use:
        return dict(res, builder="flash", model=MODEL["flash"], attempt="flash", why=why)
    return dict(res, why=why + "; " + res["why"], attempt="flash" if started else res["attempt"])


def _choose_claude(state, step_id, fable, now):
    """The Claude builder (Fable or Opus) for this slice, as before the Flash builder."""
    fb = state.get("fable") or {}
    line = float(fb.get("line") or FABLE_LINE)
    reserve = float(fb.get("reserve") if fb.get("reserve") is not None else FABLE_RESERVE)
    pf, f, pf_why = fable_projection(state, fable, now)
    slice_pts = HARD_MIN / 60.0 * f
    entry = step_entry(state, step_id) or {"id": step_id}
    planned = planned_builder(entry)
    out = lambda b, why, attempt=None: {"builder": b, "model": MODEL[b], "attempt": attempt or b, "why": why, "PF": round(pf, 1), "f": round(f, 2), "PF_why": pf_why}
    if "trial" in planned and "second" not in planned:
        return out("opus", "trial: Opus for every attempt, no rescue (4.8)")
    attempt = int(entry.get("attempts") or 1)
    volume, verdict = str(entry.get("mark") or "").lower().startswith("volume"), trial_verdict(state)
    ab = entry.get("attempt_builder") or {}
    started = ab.get("builder") if ab.get("attempt") == attempt else None
    why = None
    if started == "opus":
        return out("opus", "this attempt began on Opus; an attempt's model is fixed when it starts")
    if started == "fable":
        why = "this attempt began on Fable"
    elif volume and verdict is None:
        why = "volume before the trial's row (4.8)"
    elif planned.startswith("fable"):
        why = "planned"
    else:
        cost = top_hours(entry) * f
        prev = ab.get("builder") if ab.get("attempt") == attempt - 1 else planned.split(",")[0]
        if "rescue" in planned and attempt >= 2 and prev == "opus":
            if pf + cost < line:
                return out("fable", "rescue: the last attempt failed on Opus; PF %.1f + the attempt %.1f < %.0f" % (pf, cost, line))
            return out("opus", "rescue not covered: PF %.1f + the attempt %.1f >= %.0f" % (pf, cost, line))
        first = str(entry.get("mark") or "").lower().startswith("first")
        # spare (1.1): first-of-its-kind steps, never the second trial; volume only once Fable leads the trial (1.3)
        if (first or (volume and verdict == "fable leads")) and "second" not in planned and entry.get("id") not in SECOND_TRIAL:
            rest = 0.0
            for sid in fb.get("week_steps") or []:
                s = step_entry(state, sid)
                if s and sid != entry.get("id") and planned_builder(s).startswith("fable") and s.get("status") not in ("green", "set aside"):
                    rest += max(top_hours(s) - s.get("builder_minutes", 0) / 60.0, HARD_MIN / 60.0) * f
            if pf + cost + rest + reserve < line:
                return out("fable", "spare: PF %.1f + this %.1f + the week's Fable steps left %.1f + the reserve %.0f < %.0f" % (pf, cost, rest, reserve, line))
        return out("opus", "planned (%s)" % planned)
    if pf + slice_pts >= line:
        return out("opus", "Fable projected over its line: PF %.1f + one slice %.1f >= %.0f (%s)" % (pf, slice_pts, line, why), attempt="fable")
    return out("fable", "%s; PF %.1f + one slice %.1f < %.0f" % (why, pf, slice_pts, line))


def builder_from_plan(row):
    """STATE.json's "builder" for one of plan.json's steps (its assignment at rate 7, his yes 2A for B7 and C2c)."""
    if row["id"] in SECOND_TRIAL:
        return "opus, second trial, fable rescue"
    a = str(row.get("at7") or "").lower()
    if "trial" in a:
        return "opus, trial"
    if a.startswith("opus"):
        return "opus, fable rescue"
    return "fable"


def apply_plan(plan, state, now):
    """Each step's "need" and "builder" and the "fable" block, from the Fable plan's plan.json; returns the changes."""
    rows = {r["id"]: r for r in plan.get("steps", [])}
    week0 = last_reset(t("2026-12-08T09:00:00+01:00"))  # the plan's W1: the reset of 7 Dec to that of 14 Dec
    wk = int(round((last_reset(now) - week0).total_seconds() / (7 * 86400)))
    changed = []
    for s in state.get("steps", []):
        r = rows.get(s["id"])
        if not r:
            continue
        b = builder_from_plan(r)
        if s.get("builder") != b or s.get("need") != r.get("score"):
            changed.append("%s: %s, need %s" % (s["id"], b, r.get("score")))
        s["need"], s["builder"] = r.get("score"), b
    fb = dict(state.get("fable") or {})
    fb.update({"line": FABLE_LINE, "reserve": FABLE_RESERVE, "f": fb.get("f") or FABLE_F,
               "f_source": fb.get("f_source") or "the plan's estimate, one reading (34% at 08:31, 8 Dec)",
               "week": "W%d" % (wk + 1), "week_from": last_reset(now).isoformat(),
               "week_steps": [r["id"] for r in plan.get("steps", []) if r.get("week") == wk and builder_from_plan(r) == "fable"],
               "second_trial": list(SECOND_TRIAL), "plan": "production/lane/build-plan/FABLE-PLAN-1.md (lane-2026-11)",
               "made_by": "heartbeat.py --apply-plan", "made_at": now.isoformat(timespec="seconds")})
    fb.setdefault("extra", [])
    state["fable"] = fb
    return changed


def lease_live(stamp, now):
    if not stamp or stamp.get("state") not in ("claimed", "alive"):
        return False
    claimed = t(stamp["claimed"])
    refreshed = t(stamp.get("refreshed") or stamp["claimed"])
    return (now - refreshed).total_seconds() < LIVE_REFRESH_MIN * 60 and (now - claimed).total_seconds() < EXPIRE_MIN * 60


def pending_unclean(state, stamp, now):
    """The unclean stop the stamp shows and STATE.json does not hold yet, or None: a stamp neither live nor
    stopped (dead or expired) whose run is not in unclean_stops."""
    if not stamp or stamp.get("state") == "stopped" or lease_live(stamp, now) or not stamp.get("claimed"):
        return None
    if stamp.get("run") in {u.get("run") for u in state.get("unclean_stops", [])}:
        return None
    claimed = t(stamp["claimed"])
    refreshed = t(stamp.get("refreshed") or stamp["claimed"])
    if (now - claimed).total_seconds() >= EXPIRE_MIN * 60:
        how = "expired (claimed %s, %d minutes before)" % (claimed.astimezone(ZURICH).strftime("%H:%M"), (now - claimed).total_seconds() // 60)
    elif stamp.get("state") == "expired":
        how = "expired (marked so)"
    else:
        how = "dead (last refresh %s, not refreshed for %d minutes)" % (refreshed.astimezone(ZURICH).strftime("%H:%M"), LIVE_REFRESH_MIN)
    p = {"run": stamp.get("run"), "role": stamp.get("role"), "step": stamp.get("step"), "claimed": stamp["claimed"],
         "refreshed": stamp.get("refreshed") or stamp["claimed"], "lease": how}
    if stamp.get("stage"):
        p["stage"] = stamp["stage"]  # how far the session got through its brief (lease.py reads the session's stage file)
    if p["role"] == "build" and _BUILDER_COMMITS:
        n = _BUILDER_COMMITS(p["step"], p["claimed"], p["refreshed"])
        if n is not None:
            p["builder_commits"] = n
            if n == 0:
                # it held the lease but never reached its builder: no slice was used (16 Dec 2026)
                p["count_slice"] = False
                p["note"] = ("no commit to the builder's code on the step's branch between its claim and its last refresh: "
                             "it never reached its builder, so the slice is not counted")
    return p


def with_pending(state, p):
    """STATE.json as it reads once the session that takes the lease has written the pending unclean stop: the stop
    in unclean_stops and, for a build, one more slice of its attempt used."""
    eff = json.loads(json.dumps(state))
    eff.setdefault("unclean_stops", []).append(dict(p, pending=True))
    if p.get("role") == "build" and p.get("count_slice", True):
        for s in eff.get("steps", []) + eff.get("side_list", []):
            if s.get("id") == p.get("step"):
                s["slices"] = s.get("slices", 0) + 1
                s["slices_left"] = s.get("slices_left", 4) - 1
    return eff


def unclean_run(state, step):
    """The unclean stops on STEP since the last of its sessions that ended cleanly or the last clearing of a block
    on it: the stops "in a row"."""
    stops = state.get("unclean_stops", [])
    runs = {u.get("run") for u in stops}
    marks = [t(s["end"]) for s in state.get("sessions", []) if s.get("step") == step and s.get("end")
             and s.get("role") in WORK_ROLES and not s.get("unclean") and (s.get("run") is None or s.get("run") not in runs)]
    marks += [t(c["at"]) for c in state.get("blocks_cleared", []) if c.get("step") == step and c.get("at")]
    since = max(marks) if marks else None
    return [u for u in stops if u.get("step") == step and (u.get("claimed") or u.get("found"))
            and (since is None or t(u.get("claimed") or u.get("found")) > since)]


def unclean_block(state):
    """(step, its stops in a row) for the first step with three unclean stops in a row, or None."""
    if not _COUNT_UNCLEAN:
        return None
    seen = []
    for u in state.get("unclean_stops", []):
        if u.get("step") and u["step"] not in seen:
            seen.append(u["step"])
    for step in seen:
        run = unclean_run(state, step)
        if len(run) >= UNCLEAN_IN_A_ROW:
            return step, run
    return None


def stuck_rows(state):
    """A row when the last two unclean build stops on a step both reached no builder (builder_commits 0, recorded or
    pending): the build is held somewhere before its builder, the same way, hour after hour (16 Dec 2026)."""
    rows = []
    steps = []
    for u in state.get("unclean_stops", []):
        if u.get("step") and u["step"] not in steps:
            steps.append(u["step"])
    for step in steps:
        builds = [u for u in unclean_run(state, step) if u.get("role") == "build"]
        last = builds[-2:]
        if len(last) == 2 and all(u.get("builder_commits") == 0 for u in last):
            stages = ", ".join("%s at %s" % (u.get("run"), u.get("stage") or "an unknown stage") for u in last)
            rows.append(("stuck-%s-%s" % (step, last[-1].get("run")),
                         "Build row. Stuck: the last two build sessions on %s never reached their builder (%s); no slice "
                         "counted. Something before the builder is held the same way each time. The advisor looks first."
                         % (step, stages)))
    return rows


def side_word(state, rows):
    for s in state.get("side_list", []):
        if s.get("status") in ("red", "building") and s.get("slices_left", 1) > 0:
            return "build", "side task %s" % s.get("id"), rows
        if s.get("status") in ("todo", "ready"):
            return "verify", "side task %s" % s.get("id"), rows
    return None


def decide(state, stamp, readings, now):
    rows = []
    if state is None or stamp is None:
        return "wait", "no STATE.json or no lease ref yet", [("wait-not-launched-%s" % now.astimezone(ZURICH).date(), "Build row. The build is not launched yet: no state or no lease.")]
    if lease_live(stamp, now):
        return "wait", "the lease is live (%s, %s)" % (stamp.get("run"), stamp.get("role")), rows
    st = state.get("state", "running")
    if st == "done" or st == "waiting for a reading" or (st == "blocked" and not state.get("side_list")):
        return "wait", "state: " + st, rows
    pend = pending_unclean(state, stamp, now) if _COUNT_UNCLEAN else None
    if pend:
        state = with_pending(state, pend)
    rows += stuck_rows(state)
    block = unclean_block(state)
    if block:
        step, run = block
        errs = next((u.get("console_errors") for u in reversed(run) if u.get("console_errors")), None)
        errs = "; ".join(errs) if isinstance(errs, list) else errs
        rows = rows + [("blocked-unclean-%s-%s" % (step, run[-1].get("run")), "Build row. Blocked: %d unclean stops in a row on %s (%s). Last console errors: %s. The advisor clears it."
                 % (len(run), step, ", ".join(str(u.get("role")) for u in run), errs or "none recorded"))]
        why = "blocked: %d unclean stops in a row on %s" % (len(run), step)
        if not side_word(state, rows):
            return "wait", why, rows
    ok, why_a, arows = allowance(state, readings, now)
    if not ok:
        return "wait", "allowance: " + why_a, arows + rows
    if block:
        word, why_s, rows = side_word(state, rows)
        return word, why_s + " (%s)" % why, rows
    progress = [t(p["at"]) for p in state.get("progress", [])]
    # the advisor's clear of a thrashing pause (BUILD-METHOD 4.x "The advisor's writes"): events before it are spent
    progress += [t(c["at"]) for c in state.get("breaker_cleared", [])]
    since = max(progress) if progress else None
    events = [e for e in state.get("failure_events", []) if since is None or t(e["at"]) > since]
    if len(events) >= BREAKER_EVENTS:
        return "wait", "paused: thrashing (%d failure events since the last progress)" % len(events), [
            ("thrashing-%s" % (since.isoformat() if since else "start"), "Build row. Paused for thrashing: %s. The advisor clears it." % "; ".join(e["what"] for e in events[:5]))]
    gates = state.get("gates", [])
    active = [g for g in gates if g.get("state") in ("pending", "under way", "waiting for twins")]
    notes = state.get("lab_notes") or {}
    if notes.get("page_up") and not notes.get("arrived") and (now - t(notes["page_up"])).total_seconds() < WAIT_H * 3600 and not active:
        return "wait", "the wait for his lab notes", rows
    for g in active:
        if g["state"] == "waiting for twins" and g.get("opened") and (now - t(g["opened"])).total_seconds() < WAIT_H * 3600:
            return "wait", "gate %s waits for its twins" % g.get("n"), rows
    if active:
        return "gate", "gate %s is %s" % (active[0].get("n"), active[0]["state"]), rows
    steps = state.get("steps", [])
    minutes = sum(s.get("builder_minutes", 0) for s in steps)
    last_review = max([r.get("at_builder_minutes", 0) for r in state.get("reviews", [])] or [0])
    greens = [i for i, s in enumerate(steps) if s.get("status") == "green"]
    if minutes - last_review >= REVIEW_EVERY_MIN and greens:
        nxt = next((s for s in steps[greens[-1] + 1:] if s.get("status") not in ("green", "set aside")), None)
        if nxt is None or not nxt.get("slices"):
            return "review", "%d builder minutes since the last review" % (minutes - last_review), rows
    for h in state.get("harness_due", []):
        if not h.get("done"):
            # just in time (4.12): due once its step is the next to open, every step before it green or set aside
            i = next((k for k, s in enumerate(steps) if s["id"] == h.get("before")), None)
            if i is not None and steps[i].get("status") == "todo" and all(s.get("status") in ("green", "set aside") for s in steps[:i]):
                return "verify", "harness piece due before %s: %s" % (h["before"], h["piece"]), rows
    for s in steps:
        stt = s.get("status")
        if stt in ("ready", "verifying", "oracle flagged", "attempt failed", "escalated") or (stt in ("red", "building") and s.get("slices_left", 1) <= 0):
            return "verify", "%s: %s" % (s["id"], stt), rows
        if stt in ("red", "building"):
            nb = nobuild_run(state, s["id"])
            if len(nb) >= NOBUILD_BREAK:
                why = "paused: %d build sessions in a row on %s ended without building" % (len(nb), s["id"])
                row = ("nobuild-%s-%s" % (s["id"], nb[-1].get("run")), "Build row. Paused: %d build sessions in a row on %s ended without building (last: %s). The advisor clears it."
                       % (len(nb), s["id"], str(nb[-1].get("did"))[:160]))
                return side_word(state, rows + [row]) or ("wait", why, rows + [row])
            cs = cost_stop(state, s)
            if cs:
                row = ("cost-stop-%s-%s" % (s["id"], s.get("attempts")), "Build row. %s. The advisor brings it to Jafar with the numbers." % (cs[0].upper() + cs[1:]))
                return side_word(state, rows + [row]) or ("wait", cs, rows + [row])
            return "build", "%s: %s, %d slices left" % (s["id"], stt, s.get("slices_left", 0)), rows
        if stt == "todo":
            return "verify", "%s needs opening" % s["id"], rows
        if stt == "blocked":
            break
    return side_word(state, rows) or ("wait", "nothing to do", rows)


def focus(word, why, state):
    """What the session claims the lease for: the step or side task, gate-N, or review-N; "-" on wait."""
    if word == "wait":
        return "-"
    m = re.match(r"gate (\S+) ", why)
    if word == "gate" and m:
        return "gate-" + m.group(1)
    if word == "review":
        return "review-%d" % (len((state or {}).get("reviews", [])) + 1)
    m = re.match(r"(?:side task |harness piece due before )?([^\s:(]+)", why)
    return m.group(1) if m else "-"


def pick_refs(build_ref=None, lease_ref=None, env=None):
    """(build ref, lease ref) or raises ValueError: the options, else LEDGER_BUILD_REF and LEDGER_LEASE_REF, else the
    real refs. A trial (either ref not the real one) must name both, and neither may be a real ref."""
    env = os.environ if env is None else env
    b = build_ref or env.get("LEDGER_BUILD_REF") or REAL_BUILD
    l = lease_ref or env.get("LEDGER_LEASE_REF") or REAL_LEASE
    if (b, l) != (REAL_BUILD, REAL_LEASE) and ({b, l} & {REAL_BUILD, REAL_LEASE} or b == l):
        raise ValueError("a trial names both its own refs and never a real one (build %s, lease %s)" % (b, l))
    return b, l


def fetch_ref(repo, ref):
    """Fetch one branch into origin/REF; False when it is missing or unreachable (then it reads as absent)."""
    r = subprocess.run(["git", "-C", repo, "fetch", "-q", "origin", "+refs/heads/%s:refs/remotes/origin/%s" % (ref, ref)], capture_output=True)
    return r.returncode == 0


def git_json(repo, ref, path):
    r = subprocess.run(["git", "-C", repo, "show", "%s:%s" % (ref, path)], capture_output=True, text=True)
    return json.loads(r.stdout) if r.returncode == 0 and r.stdout.strip() else None


def new_state(prompt_path):
    text = open(prompt_path, encoding="utf-8").read()
    steps = []
    for m in re.finditer(r"^### ([A-D]\d+[a-z]?) (.+)\n([\d.]+); ([\d.]+) to ([\d.]+) h; ([^.\n]+)", text, re.M):
        steps.append({"id": m.group(1), "title": m.group(2).strip(), "share": float(m.group(3)),
                      "planned_hours": [float(m.group(4)), float(m.group(5))], "mark": m.group(6).strip(),
                      "status": "todo", "attempts": 0, "slices": 0, "slices_left": 4, "builder_minutes": 0})
    gates = [{"n": i + 1, "after": a, "state": "not yet"} for i, a in enumerate(["B9", "C16", "C26", "C34", "D3"])]
    return {"state": "running", "steps": steps, "gates": gates, "sessions": [], "reviews": [], "failure_events": [],
            "progress": [], "side_list": [], "harness_due": [{"piece": "perturbations for second routes", "before": "A4"},
            {"piece": "keyframe capture and its rubric", "before": "A2"}, {"piece": "mock-bot conformance test", "before": "B9"}],
            "lab_notes": {}, "readings_used": [], "unclean_stops": [], "blocks_cleared": [],
            "shares_sum": round(sum(s["share"] for s in steps), 1)}


def selftest():
    now = t("2026-12-09T10:00:00+01:00")  # a Wednesday
    rd = lambda at, p, bo=False: {"at": t(at), "percent": p, "build_only": bo}
    fresh = [rd("2026-12-09T08:00:00+01:00", 20)]
    stopped = {"run": "x", "role": "build", "claimed": "2026-12-09T08:42:00+01:00", "refreshed": "2026-12-09T09:30:00+01:00", "state": "stopped"}
    def S(**kw):
        s = {"state": "running", "steps": [{"id": "A1", "status": "green", "builder_minutes": 40, "slices": 2},
                                           {"id": "A2", "status": "building", "slices": 1, "slices_left": 3, "builder_minutes": 20}],
             "gates": [], "sessions": [], "reviews": [], "failure_events": [], "progress": [{"at": "2026-12-08T20:00:00+01:00", "step": "A1"}]}
        s.update(kw)
        return s
    cases = [
        ("clean: a step building with slices left", S(), stopped, fresh, "build"),
        ("cost stop planted: attempt 2 not begun, 200 builder minutes against a 1.33 h top: waits",
         S(steps=[{"id": "A1", "status": "green", "builder_minutes": 40, "slices": 2}, {"id": "A2", "status": "red", "attempts": 2, "slices": 0, "slices_left": 4, "builder_minutes": 200}], reviews=[{"at_builder_minutes": 1000}]), stopped, fresh, "wait"),
        ("cost stop: attempt 2 already begun (a slice in) carries on",
         S(steps=[{"id": "A1", "status": "green", "builder_minutes": 40, "slices": 2}, {"id": "A2", "status": "building", "attempts": 2, "slices": 1, "slices_left": 3, "builder_minutes": 200}], reviews=[{"at_builder_minutes": 1000}]), stopped, fresh, "build"),
        ("cost stop: a first attempt is never stopped",
         S(steps=[{"id": "A1", "status": "green", "builder_minutes": 40, "slices": 2}, {"id": "A2", "status": "building", "attempts": 1, "slices": 0, "slices_left": 4, "builder_minutes": 500}], reviews=[{"at_builder_minutes": 1000}]), stopped, fresh, "build"),
        ("cost stop: his cost_ok minutes lift the cap",
         S(steps=[{"id": "A1", "status": "green", "builder_minutes": 40, "slices": 2}, {"id": "A2", "status": "red", "attempts": 2, "slices": 0, "slices_left": 4, "builder_minutes": 200}], cost_ok={"A2": {"minutes": 400, "by": "his yes"}}, reviews=[{"at_builder_minutes": 1000}]), stopped, fresh, "build"),
        ("cost stop: Flash minutes do not count (200 builder minutes, 150 of them Flash's)",
         S(steps=[{"id": "A1", "status": "green", "builder_minutes": 40, "slices": 2}, {"id": "A2", "status": "red", "attempts": 2, "slices": 0, "slices_left": 4, "builder_minutes": 200}], sessions=[{"run": "hb-f1", "role": "build", "step": "A2", "builder": "flash", "minutes": 150, "start": "2026-12-09T06:00:00+01:00"}], reviews=[{"at_builder_minutes": 1000}]), stopped, fresh, "build"),
        ("cost stop planted: Claude minutes still count (200 builder minutes, 150 of them Fable's)",
         S(steps=[{"id": "A1", "status": "green", "builder_minutes": 40, "slices": 2}, {"id": "A2", "status": "red", "attempts": 2, "slices": 0, "slices_left": 4, "builder_minutes": 200}], sessions=[{"run": "hb-c1", "role": "build", "step": "A2", "builder": "fable", "minutes": 150, "start": "2026-12-09T06:00:00+01:00"}], reviews=[{"at_builder_minutes": 1000}]), stopped, fresh, "wait"),
        ("cost stop: under twice the planned top builds",
         S(steps=[{"id": "A1", "status": "green", "builder_minutes": 40, "slices": 2}, {"id": "A2", "status": "red", "attempts": 2, "slices": 0, "slices_left": 4, "builder_minutes": 150}], reviews=[{"at_builder_minutes": 1000}]), stopped, fresh, "build"),
        ("no state yet", None, stopped, fresh, "wait"),
        ("a live lease", S(), dict(stopped, state="alive", refreshed="2026-12-09T09:55:00+01:00", claimed="2026-12-09T09:42:00+01:00"), fresh, "wait"),
        ("a lease claimed but not refreshed for 13 minutes is dead", S(), dict(stopped, state="alive", claimed="2026-12-09T09:42:00+01:00", refreshed="2026-12-09T09:47:00+01:00"), fresh, "build"),
        ("planted: an 80-minute lease is live at 70 minutes (refreshed 5 minutes ago)", S(), dict(stopped, state="alive", claimed="2026-12-09T08:50:00+01:00", refreshed="2026-12-09T09:55:00+01:00"), fresh, "wait"),
        ("planted: an expired lease (claimed 86 minutes ago, refreshed 8 minutes ago)", S(), dict(stopped, state="alive", claimed="2026-12-09T08:34:00+01:00", refreshed="2026-12-09T09:52:00+01:00"), fresh, "build"),
        ("allowance: P + r over 85", S(sessions=[{"start": "2026-12-09T08:00:00+01:00", "end": "2026-12-09T10:00:00+01:00"}]), stopped, [rd("2026-12-09T08:00:00+01:00", 62)], "wait"),
        ("allowance: under 85 just", S(sessions=[{"start": "2026-12-09T08:00:00+01:00", "end": "2026-12-09T09:00:00+01:00"}]), stopped, [rd("2026-12-09T08:00:00+01:00", 60)], "build"),
        ("planted, 10 Dec: unmarked readings at 73% with a slow measured rate still build (it was 73 + 12 = 85, a wait)", S(sessions=[{"start": "2026-12-08T22:00:00+01:00", "end": "2026-12-09T07:00:00+01:00"}]), stopped, [rd("2026-12-08T22:00:00+01:00", 68), rd("2026-12-09T07:00:00+01:00", 73)], "build"),
        ("... and a fast measured rate still waits", S(sessions=[{"start": "2026-12-08T22:00:00+01:00", "end": "2026-12-09T03:00:00+01:00"}]), stopped, [rd("2026-12-08T22:00:00+01:00", 40), rd("2026-12-09T03:00:00+01:00", 80)], "wait"),
        ("fallback: newest 30 h old, projected from it at 12 an hour under 75", S(), stopped, [rd("2026-12-08T04:00:00+01:00", 30)], "build"),
        ("fallback: newest 30 h old and P + 12 over 75", S(sessions=[{"start": "2026-12-08T05:00:00+01:00", "end": "2026-12-08T08:00:00+01:00"}]), stopped, [rd("2026-12-08T04:00:00+01:00", 30)], "wait"),
        ("fallback ends: newest 100 h old", S(), stopped, [rd("2026-12-05T06:00:00+01:00", 10)], "wait"),
        ("thrashing: three failure events since the last progress", S(failure_events=[{"at": "2026-12-09T0%d:00:00+01:00" % i, "what": "e%d" % i} for i in (1, 2, 3)]), stopped, fresh, "wait"),
        ("thrashing cleared by the advisor after the third event: no pause", S(failure_events=[{"at": "2026-12-09T0%d:00:00+01:00" % i, "what": "e%d" % i} for i in (1, 2, 3)], breaker_cleared=[{"at": "2026-12-09T04:00:00+01:00", "by": "advisor", "why": "t"}]), stopped, fresh, "build"),
        ("two failure events do not trip the breaker", S(failure_events=[{"at": "2026-12-09T0%d:00:00+01:00" % i, "what": "e%d" % i} for i in (1, 2)]), stopped, fresh, "build"),
        ("no-build planted: two build sessions on the step that ended 'preflight failed' pause the build", S(sessions=[{"run": "hb-p%d" % i, "role": "build", "step": "A2", "start": "2026-12-09T0%d:00:00+01:00" % i, "did": "preflight failed: merge"} for i in (7, 8)]), stopped, fresh, "wait"),
        ("no-build: one such session does not", S(sessions=[{"run": "hb-p7", "role": "build", "step": "A2", "start": "2026-12-09T07:00:00+01:00", "did": "no ready-made start: x"}]), stopped, fresh, "build"),
        ("no-build: a building session between them breaks the run", S(sessions=[{"run": "hb-p6", "role": "build", "step": "A2", "start": "2026-12-09T06:00:00+01:00", "did": "Flash builder not available: 401"}, {"run": "hb-s", "role": "build", "step": "A2", "start": "2026-12-09T07:00:00+01:00", "did": "A2 slice 1: ready"}, {"run": "hb-p8", "role": "build", "step": "A2", "start": "2026-12-09T08:00:00+01:00", "did": "preflight failed: x"}]), stopped, fresh, "build"),
        ("no-build: the advisor's clearing after the two ends the pause", S(sessions=[{"run": "hb-p%d" % i, "role": "build", "step": "A2", "start": "2026-12-09T0%d:00:00+01:00" % i, "did": "preflight failed: merge"} for i in (7, 8)], blocks_cleared=[{"step": "A2", "at": "2026-12-09T09:00:00+01:00", "why": "x"}]), stopped, fresh, "build"),
        ("a gate pending", S(gates=[{"n": 1, "state": "pending"}]), stopped, fresh, "gate"),
        ("a gate waiting for its twins under 24 h", S(gates=[{"n": 1, "state": "waiting for twins", "opened": "2026-12-09T01:00:00+01:00"}]), stopped, fresh, "wait"),
        ("a gate waiting for its twins over 24 h: the gate checker writes them", S(gates=[{"n": 1, "state": "waiting for twins", "opened": "2026-12-08T01:00:00+01:00"}]), stopped, fresh, "gate"),
        ("the wait for his lab notes", S(lab_notes={"page_up": "2026-12-09T02:00:00+01:00", "arrived": False}), stopped, fresh, "wait"),
        ("review: two builder hours, the last step green, nothing of the next built",
         S(steps=[{"id": "A1", "status": "green", "builder_minutes": 130}, {"id": "A2", "status": "todo", "slices": 0}]), stopped, fresh, "review"),
        ("verify: a builder returned ready", S(steps=[{"id": "A1", "status": "green"}, {"id": "A2", "status": "ready", "slices": 2}]), stopped, fresh, "verify"),
        ("verify: slices ran out", S(steps=[{"id": "A1", "status": "green"}, {"id": "A2", "status": "building", "slices": 4, "slices_left": 0}]), stopped, fresh, "verify"),
        ("verify: an oracle flagged", S(steps=[{"id": "A1", "status": "green"}, {"id": "A2", "status": "oracle flagged"}]), stopped, fresh, "verify"),
        ("verify: a harness piece due before its step", S(steps=[{"id": "A1", "status": "green"}, {"id": "A2", "status": "green"}, {"id": "A4", "status": "todo"}], harness_due=[{"piece": "perturbations", "before": "A4"}]), stopped, fresh, "verify"),
        ("planted: at launch every harness piece waits for its own step; the first firing opens A1 (4.6)",
         S(steps=[{"id": i, "status": "todo", "slices": 0, "slices_left": 4, "builder_minutes": 0} for i in "A1 A2 A3 A4a A4".split()], harness_due=[{"piece": "perturbations", "before": "A4"}, {"piece": "keyframes", "before": "A2"}], progress=[]), stopped, fresh, "verify:A1 needs opening"),
        ("planted: a piece is not due while an earlier step is still building",
         S(steps=[{"id": "A1", "status": "green"}, {"id": "A2", "status": "building", "slices_left": 3}, {"id": "A4", "status": "todo"}], harness_due=[{"piece": "perturbations", "before": "A4"}]), stopped, fresh, "build"),
        ("done", S(state="done"), stopped, fresh, "wait"),
        ("blocked with an empty side list", S(state="blocked"), stopped, fresh, "wait"),
    ]
    bad = 0
    for name, state, stamp, readings, want in cases:
        word, why, _ = decide(state, stamp, readings, now)
        want, _, why_want = want.partition(":")
        ok = word == want and why.startswith(why_want)
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ": " + word + ("" if ok else " (wanted %s; %s)" % (want, why)))
    # just after the Monday reset, the only reading from before it and under 24 h old: no session starts
    word, why, _ = decide(S(), stopped, [rd("2026-12-07T12:30:00+01:00", 70)], t("2026-12-07T15:00:00+01:00"))
    ok = word == "wait" and "no reading since the reset" in why
    bad += not ok
    print(("ok   " if ok else "FAIL ") + "after the reset with no reading since, the newest under 24 h old: " + word + ("" if ok else " (" + why + ")"))
    # the reset in winter and summer
    w = last_reset(t("2026-12-07T12:59:00+01:00")).astimezone(dt.timezone.utc).isoformat()
    s = last_reset(t("2026-07-08T10:00:00+02:00")).astimezone(dt.timezone.utc).isoformat()
    ok = w.startswith("2026-11-30T12:00") and s.startswith("2026-07-06T11:00")
    bad += not ok
    print(("ok   " if ok else "FAIL ") + "the reset: Monday 13:00 Zurich is 12:00 UTC in winter, 11:00 in summer (%s, %s)" % (w, s))
    # build-only rate: measured 9 over two session hours is used; 15 once is capped at 12; 15 twice is used
    st = {"sessions": [{"start": "2026-12-08T00:00:00+01:00", "end": "2026-12-08T03:00:00+01:00"}, {"start": "2026-12-08T04:00:00+01:00", "end": "2026-12-08T07:00:00+01:00"}]}
    r1, _ = burn_rate(st, [rd("2026-12-08T00:00:00+01:00", 10), rd("2026-12-08T03:30:00+01:00", 37, True)])
    r2, _ = burn_rate(st, [rd("2026-12-08T00:00:00+01:00", 10), rd("2026-12-08T03:30:00+01:00", 55, True)])
    r3, _ = burn_rate(st, [rd("2026-12-08T00:00:00+01:00", 10), rd("2026-12-08T03:30:00+01:00", 55, True), rd("2026-12-08T07:30:00+01:00", 100, True)])
    ok = abs(r1 - 9) < 1e-9 and r2 == 12 and abs(r3 - 15) < 1e-9
    bad += not ok
    print(("ok   " if ok else "FAIL ") + "burn rate: 9 measured is used, 15 once capped at 12, 15 twice used (%.1f, %.1f, %.1f)" % (r1, r2, r3))
    # "build only since HH:MM": the stretch runs from the reading at that time across the readings between (8 Dec)
    r4, _ = burn_rate(st, [rd("2026-12-08T00:00:00+01:00", 10), rd("2026-12-08T01:00:00+01:00", 11), rd("2026-12-08T02:00:00+01:00", 12),
                           dict(rd("2026-12-08T03:30:00+01:00", 16, True), since=t("2026-12-08T00:00:00+01:00"))])
    r5, _ = burn_rate(st, [rd("2026-12-08T00:00:00+01:00", 10), rd("2026-12-08T01:00:00+01:00", 11), rd("2026-12-08T02:00:00+01:00", 12),
                           rd("2026-12-08T03:30:00+01:00", 16, True)])
    ok = abs(r4 - 2) < 1e-9 and r5 == 12
    bad += not ok
    print(("ok   " if ok else "FAIL ") + "burn rate over a marked stretch: since 00:00 gives 2 over three session hours; unmarked short intervals keep 12 (%.1f, %.1f)" % (r4, r5))
    rows = readings_from_rows([{"at": "2026-12-07T16:32:00+01:00", "text": "Allowance: 14%. build only since the last reading: yes"}, {"at": "2026-12-07T17:00:00+01:00", "text": "Build row."}])
    ok = len(rows) == 1 and rows[0]["percent"] == 14 and rows[0]["build_only"]
    bad += not ok
    print(("ok   " if ok else "FAIL ") + "readings read from rows (one reading, build only)")
    n_unclean, bad_unclean = unclean_selftest(now, S, stopped, fresh)
    bad += bad_unclean
    n_refs, bad_refs = refs_selftest()
    bad += bad_refs
    n_builder, bad_builder = builder_selftest()
    bad += bad_builder
    n_week, bad_week = week_ceiling_selftest(S, stopped)
    bad += bad_week
    n_flash, bad_flash = flash_selftest()
    bad += bad_flash
    w_now = t("2026-12-10T10:42:00+01:00")
    w_checks = [("waited: an allowance wait leaves a row keyed by the hour", waited_row("wait", "allowance: P 85.0", w_now) == [("waited-2026-12-10-10", "Build row. The build waited at 10:42: allowance: P 85.0.")]),
                ("waited: a live lease leaves none", waited_row("wait", "the lease is live (x)", w_now) == []),
                ("waited: a build leaves none", waited_row("build", "C5: building", w_now) == [])]
    for name, ok in w_checks:
        print(("ok   " if ok else "FAIL ") + name)
        bad += 0 if ok else 1
    total = len(cases) + 4 + n_unclean + n_refs + n_builder + n_week + n_flash + len(w_checks)
    print("%d of %d hold" % (total - bad, total))
    return 1 if bad else 0


def week_ceiling_selftest(S, stopped):
    """His ceiling for one week (TOOLS-B4): in place of 85 for that week only, set from his words, lapsing at the
    Monday 13:00 reset. Then the planted fault: the field not honoured, which the raised-ceiling case must catch."""
    global _HONOUR_WEEK_CEILING
    now = t("2026-12-09T10:00:00+01:00")  # a Wednesday; the week's reset is Monday 7 Dec 13:00
    rd = lambda at, p: {"at": t(at), "percent": p, "build_only": False}
    r80 = [rd("2026-12-09T09:30:00+01:00", 80)]  # P 80, P + r 92: over 85
    r50 = [rd("2026-12-09T09:30:00+01:00", 50)]  # P 50, P + r 62
    old = [rd("2026-12-08T04:00:00+01:00", 30)]  # 30 h old: the fallback, P 30, P + 12 42
    W = lambda pct=95, words="Let it run to 95 this week.", **kw: dict({"percent": pct, "week_from": "2026-12-07T13:00:00+01:00", "words": words,
                                                                    "set_at": "2026-12-09T09:00:00+01:00", "source": "his page, 9 Dec 09:00"}, **kw)
    nowk = lambda d: {k: v for k, v in d.items() if k != "week_from"}
    cases = [
        ("week ceiling: none, a reading of 80 waits (85)", S(), r80, now, "wait", " 85"),
        ("week ceiling: his 95 for this week lets it build", S(week_ceiling=W()), r80, now, "build", None),
        ("week ceiling: his 95 for last week has lapsed (85)", S(week_ceiling=W(week_from="2026-11-30T13:00:00+01:00")), r80, now, "wait", "allowance: P 80.0"),
        ("week ceiling: still his on Monday 12:59, before the reset", S(week_ceiling=W()), [rd("2026-12-14T12:30:00+01:00", 80)], t("2026-12-14T12:59:00+01:00"), "build", None),
        ("week ceiling: lapsed at Monday 13:00, the reset (85)", S(week_ceiling=W()), [rd("2026-12-14T13:05:00+01:00", 80)], t("2026-12-14T13:10:00+01:00"), "wait", "allowance: P 80.0"),
        ("week ceiling: words without the number are not his setting (85)", S(week_ceiling=W(words="Let it run longer this week.")), r80, now, "wait", " 85"),
        ("week ceiling: 195 in his words does not set 95 (85)", S(week_ceiling=W(words="Row 195: let it run.")), r80, now, "wait", " 85"),
        ("week ceiling: no words (85)", S(week_ceiling=W(words="")), r80, now, "wait", " 85"),
        ("week ceiling: 150 is not a percent (85)", S(week_ceiling=W(pct=150, words="150")), r80, now, "wait", " 85"),
        ("week ceiling: week_from not a Monday 13:00 reset (85)", S(week_ceiling=W(week_from="2026-12-08T09:00:00+01:00")), r80, now, "wait", " 85"),
        ("week ceiling: no week_from, set_at this week counts for this week", S(week_ceiling=nowk(W())), r80, now, "build", None),
        ("week ceiling: no week_from, set_at last week has lapsed (85)", S(week_ceiling=nowk(W(set_at="2026-12-06T20:00:00+01:00"))), r80, now, "wait", " 85"),
        ("week ceiling: his 60 holds it lower (62 waits)", S(week_ceiling=W(pct=60, words="Stop at 60% this week.")), r50, now, "wait", " 60"),
        ("week ceiling: without it 62 builds", S(), r50, now, "build", None),
        ("week ceiling: his 40 lowers the fallback's 75 (42 waits)", S(week_ceiling=W(pct=40, words="40 this week, no more.")), old, now, "wait", " 40"),
        ("week ceiling: his 95 leaves the fallback at 75", S(week_ceiling=W()), old, now, "build", None),
    ]
    bad = 0
    for name, state, readings, at, want, has in cases:
        word, why, _ = decide(state, stopped, readings, at)
        ok = word == want and (has is None or has in why)
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ": " + word + ("" if ok else " (wanted %s with %r; %s)" % (want, has, why)))
    # planted: the field not honoured; the raised-ceiling case must then wait
    _HONOUR_WEEK_CEILING = False
    try:
        word, why, _ = decide(S(week_ceiling=W()), stopped, r80, now)
    finally:
        _HONOUR_WEEK_CEILING = True
    ok = word == "wait"
    bad += not ok
    print(("ok   " if ok else "FAIL ") + "planted: his ceiling not honoured, the 95 case is caught (it waits): " + word)
    return len(cases) + 1, bad


def unclean_selftest(now, S, stopped, fresh):
    """Unclean stops (4.6): three in a row on one step block the build; an unclean build counts as a slice. Then
    the planted fault: the counting turned off, which the block and slice cases must catch."""
    global _COUNT_UNCLEAN
    U = lambda run, step, at, role="build": {"run": run, "role": role, "step": step, "found": at, "lease": "dead"}
    dead = dict(stopped, run="hb-c", step="A2", state="alive", claimed="2026-12-09T09:02:00+01:00", refreshed="2026-12-09T09:30:00+01:00")
    three = [U("hb-a", "A2", "2026-12-09T07:40:00+01:00"), U("hb-b", "A2", "2026-12-09T08:40:00+01:00"), U("hb-c", "A2", "2026-12-09T09:40:00+01:00")]
    clean = {"run": "hb-v", "role": "verify", "step": "A2", "start": "2026-12-09T08:45:00+01:00", "end": "2026-12-09T08:58:00+01:00"}
    cases = [
        ("unclean: three in a row on one step block the build (wait, a row)", S(unclean_stops=three), stopped, "wait", "blocked-unclean-A2"),
        ("unclean: two recorded and the dead stamp's third, not yet recorded, block it", S(unclean_stops=three[:2]), dead, "wait", "blocked-unclean-A2"),
        ("unclean: a clean session on the step between them breaks the row", S(unclean_stops=three, sessions=[clean]), stopped, "build", None),
        ("unclean: three spread over two steps block nothing", S(unclean_stops=[U("hb-a", "A1", "2026-12-08T21:00:00+01:00")] + three[1:]), stopped, "build", None),
        ("unclean: the stamp's run already recorded is not counted twice", S(unclean_stops=three[1:]), dead, "build", None),
        ("unclean: a dead build on the attempt's last slice counts as that slice (verify)",
         S(steps=[{"id": "A1", "status": "green"}, {"id": "A2", "status": "building", "slices": 3, "slices_left": 1}]), dead, "verify", None),
        ("unclean: blocked with a side task, the side task runs alone", S(unclean_stops=three, side_list=[{"id": "sweep-1", "status": "todo"}]), stopped, "verify", "blocked-unclean-A2"),
        ("unclean: the advisor's clearing after the three ends the block", S(unclean_stops=three, blocks_cleared=[{"step": "A2", "at": "2026-12-09T09:50:00+01:00", "why": "x"}]), stopped, "build", None),
        ("unclean: an expired stamp (claimed 86 minutes ago, refreshed lately) is an unclean stop",
         S(unclean_stops=three[:2]), dict(dead, claimed="2026-12-09T08:34:00+01:00", refreshed="2026-12-09T09:56:00+01:00"), "wait", "blocked-unclean-A2"),
    ]
    out = []
    for name, state, stamp, want, row in cases:
        word, why, rows = decide(state, stamp, fresh, now)
        ok = word == want and (row is None or any(k.startswith(row) for k, _ in rows))
        out.append((name, ok, "%s (%s) %s" % (word, why, rows)))
    word, why, _ = decide(S(unclean_stops=three[:2]), dead, fresh, now)
    pend = pending_unclean(S(unclean_stops=three[:2]), dead, now)
    out.append(("unclean: the pending stop is named for the session to record (run, role, step)",
                bool(pend) and (pend["run"], pend["role"], pend["step"]) == ("hb-c", "build", "A2") and focus("build", "A2: building, 3 slices left", None) == "A2", str(pend)))
    # builder progress (16 Dec 2026): a dead build with no builder commit is not a slice; two in a row give a stuck row
    global _BUILDER_COMMITS
    last = S(steps=[{"id": "A1", "status": "green"}, {"id": "A2", "status": "building", "slices": 3, "slices_left": 1}])
    held = dict(U("hb-b", "A2", "2026-12-09T08:40:00+01:00"), claimed="2026-12-09T07:40:00+01:00", builder_commits=0, stage="brief")
    saved = _BUILDER_COMMITS
    try:
        _BUILDER_COMMITS = lambda step, since, until: 0
        word0, why0, _ = decide(last, dead, fresh, now)
        pend0 = pending_unclean(last, dead, now)
        out.append(("unclean: a dead build with no builder commit uses no slice (the last slice is still there: build)",
                    word0 == "build" and pend0.get("count_slice") is False and pend0.get("builder_commits") == 0, "%s %s %s" % (word0, why0, pend0)))
        w1, _, rows1 = decide(S(unclean_stops=[held]), dead, fresh, now)
        out.append(("unclean: two builds in a row that never reached their builder give a stuck row",
                    any(k.startswith("stuck-A2-hb-c") for k, _ in rows1), "%s %s" % (w1, rows1)))
        _BUILDER_COMMITS = lambda step, since, until: 2
        word2, _, _ = decide(last, dead, fresh, now)
        w3, _, rows3 = decide(S(unclean_stops=[held]), dead, fresh, now)
        out.append(("unclean: a dead build that committed builder work still counts as its slice (verify), and gives no stuck row",
                    word2 == "verify" and not any(k.startswith("stuck-") for k, _ in rows3), "%s %s" % (word2, rows3)))
    finally:
        _BUILDER_COMMITS = saved
    # 16 Dec 2026 (the fairness audit): runs whose builder never started book no DeepSeek dollar against Flash
    now2 = t("2026-12-16T09:00:00+01:00")
    fs = {"step": [{"id": "B1", "status": "red", "attempts": 2, "attempt_builder": {"attempt": 2, "builder": "flash"}}],
          "sessions": [{"run": "hb-ns", "role": "build", "step": "B1", "start": "2026-12-16T05:43+01:00", "builder": "flash", "status": "builder not started"},
                       {"run": "hb-pf", "role": "build", "step": "B1", "start": "2026-12-16T04:43+01:00", "builder": "flash", "status": "building", "note": "preflight failed: merge"},
                       {"run": "hb-ok", "role": "build", "step": "B1", "start": "2026-12-16T06:41+01:00", "builder": "flash", "status": "ready"}],
          "unclean": [{"run": "hb-u0", "role": "build", "step": "B1", "claimed": "2026-12-16T01:44:00+01:00", "builder_commits": 0, "count_slice": False},
                      {"run": "hb-u1", "role": "build", "step": "B1", "claimed": "2026-12-16T02:44:00+01:00", "builder_commits": 3}]}
    st2 = {"steps": fs["step"], "sessions": fs["sessions"], "unclean_stops": fs["unclean"], "flash": {"slices": []}}
    got = unpriced_flash_runs(st2, last_reset(now2), now2, set())
    out.append(("flash dollars: a session whose builder never started and a stop with no builder commit book nothing; real ones still do",
                sorted(got) == ["hb-ok", "hb-u1"], str(got)))
    # the planted fault: the counting turned off; the block, pending and last-slice cases must now fail
    _COUNT_UNCLEAN = False
    try:
        caught = sum(1 for name, state, stamp, want, row in (cases[0], cases[1], cases[5], cases[8])
                     if decide(state, stamp, fresh, now)[0] != want)
    finally:
        _COUNT_UNCLEAN = True
    out.append(("unclean planted: with the counting turned off, the four block and slice cases fail (%d of 4 caught)" % caught, caught == 4, ""))
    bad = 0
    for name, ok, got in out:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else "\n       " + got[:300]))
    return len(out), bad


def flash_selftest():
    """The Flash builder (ACCT2-NIGHT-5 job M): first attempts from A4a on, trials kept, the Claude line after one failed
    Flash attempt, the weekly cap from his words, with planted cases."""
    global _FLASH_CAP_CHECK
    now = t("2026-12-09T10:00:00+01:00")  # a Wednesday; the reset was Monday 7 Dec 13:00
    fr = [{"at": t("2026-12-09T09:00:00+01:00"), "percent": 40}]
    steps = [{"id": "A1", "mark": "first, Fable", "status": "green", "builder": "fable", "planned_hours": [0.9, 1.4]},
             {"id": "A2", "mark": "volume (trial), Opus", "status": "green", "builder": "opus, trial", "planned_hours": [0.7, 1.0]},
             {"id": "A3", "mark": "volume (trial), Opus", "status": "red", "builder": "opus, trial", "planned_hours": [0.7, 1.0], "attempts": 1},
             {"id": "A4a", "mark": "first, Fable", "status": "todo", "builder": "fable", "planned_hours": [1.0, 1.4], "attempts": 1},
             {"id": "B7", "mark": "first, Fable", "status": "todo", "builder": "opus, second trial, fable rescue", "planned_hours": [0.7, 1.1], "attempts": 1},
             {"id": "B9", "mark": "volume", "status": "todo", "builder": "opus, fable rescue", "planned_hours": [0.7, 1.1], "attempts": 1}]
    FB = lambda **kw: dict({"model": "deepseek-flash", "from_step": "A4a", "cap_dollars": 15, "cap_words": "his DeepSeek trial budget, US$15 a week (test words)",
                            "cap_source": "selftest", "slices": []}, **kw)
    sl = lambda at, d, step="A4a": {"run": "r", "step": step, "at": at, "window": "peak", "dollars": d}
    def S(edit=None, flash="default", **kw):
        st = {"state": "running", "steps": json.loads(json.dumps(steps)), "sessions": [], "fable": {"line": 95, "reserve": 15, "f": 7.0, "week_steps": ["A1", "A4a"]}}
        if flash == "default":
            st["flash"] = FB()
        elif flash is not None:
            st["flash"] = flash
        for x in st["steps"]:
            x.update((edit or {}).get(x["id"], {}))
        st.update(kw)
        return st
    out = []
    def case(name, state, step, want, why=None, attempt=None):
        b = choose_builder(state, step, fr, now)
        ok = b["builder"] == want and (why is None or why in b["why"]) and (attempt is None or b["attempt"] == attempt)
        out.append((name, ok, "%s, attempt %s: %s" % (b["builder"], b["attempt"], b["why"])))
        return b
    case("flash: no flash block, A4a stays as the Fable plan says", S(flash=None), "A4a", "fable", "planned")
    case("flash: A4a's first attempt is Flash", S(), "A4a", "flash", "first attempt on Flash", "flash")
    case("flash: a volume step's first attempt (B9) is Flash", S(), "B9", "flash", "first attempt on Flash")
    case("flash planted: A3, the open Opus trial, keeps Opus", S(), "A3", "opus", "trial")
    case("flash planted: the second trial (B7) keeps its Opus start", S(), "B7", "opus", "planned")
    case("flash planted: a step before A4a that is not a trial keeps the Claude line", S({"A3": {"builder": "opus, fable rescue", "mark": "volume"}}), "A3", "fable")
    case("flash planted: a side task (not one of the steps) keeps the Claude line", S(), "side-1", "fable")
    case("flash planted: after two failed Flash attempts, B9's third attempt is Opus, not a Fable rescue",
         S({"B9": {"attempts": 3, "attempt_builder": {"attempt": 2, "builder": "flash"}}}, trial={"verdict": "opus enough"}), "B9", "opus", "never Fable")
    case("flash: ... and before the trial's row too (never Fable on a functional step)",
         S({"B9": {"attempts": 3, "attempt_builder": {"attempt": 2, "builder": "flash"}}}), "B9", "opus", "never Fable")
    case("flash: an attempt begun on Flash stays Flash on its next slice", S({"A4a": {"attempt_builder": {"attempt": 1, "builder": "flash"}}}), "A4a", "flash", "began on Flash")
    case("flash planted: an attempt begun on Fable stays Fable", S({"A4a": {"attempt_builder": {"attempt": 1, "builder": "fable"}}}), "A4a", "fable", "began on Fable")
    case("flash planted: the week's US$14.50 + one slice US$1.00 would pass the cap US$15: Opus builds, the line says so",
         S(flash=FB(slices=[sl("2026-12-08T10:00:00+01:00", 14.5)])), "A4a", "opus", "Flash skipped: the week's DeepSeek US$14.50")
    case("flash planted: a skipped slice of an attempt begun on Flash keeps the attempt word flash",
         S({"A4a": {"attempt_builder": {"attempt": 1, "builder": "flash"}}}, flash=FB(slices=[sl("2026-12-08T10:00:00+01:00", 14.5)])), "A4a", "opus", "Flash skipped", "flash")
    case("flash: last week's US$20 does not count against this week's cap", S(flash=FB(slices=[sl("2026-12-05T10:00:00+01:00", 20)])), "A4a", "flash")
    case("flash: one slice is the dearest this week (US$2.50 + 2.00 > 4 skips)", S(flash=FB(cap_dollars=4, cap_words="4 dollars", slices=[sl("2026-12-08T10:00:00+01:00", 0.5), sl("2026-12-08T11:00:00+01:00", 2.0)])), "A4a", "opus", "would pass")
    case("flash: ... and within a cap of US$5 it is Flash", S(flash=FB(cap_dollars=5, cap_words="5 dollars", slices=[sl("2026-12-08T10:00:00+01:00", 0.5), sl("2026-12-08T11:00:00+01:00", 2.0)])), "A4a", "flash")
    case("flash planted: no cap, no Flash", S(flash=FB(cap_dollars=None)), "A4a", "opus", "no weekly DeepSeek cap")
    case("flash planted: a cap not in his words, no Flash", S(flash=FB(cap_words="his trial budget")), "A4a", "opus", "not in his words")
    case("flash planted: 115 in his words does not set 15", S(flash=FB(cap_words="row 115")), "A4a", "opus", "not in his words")
    case("flash planted: a cap set for last week has lapsed", S(flash=FB(cap_week_from="2026-11-30T13:00:00+01:00")), "A4a", "opus", "lapsed")
    case("flash: a cap set for this week holds", S(flash=FB(cap_week_from="2026-12-07T13:00:00+01:00")), "A4a", "flash")
    _FLASH_CAP_CHECK = False
    try:
        b = choose_builder(S(flash=FB(slices=[sl("2026-12-08T10:00:00+01:00", 14.5)])), "A4a", fr, now)
    finally:
        _FLASH_CAP_CHECK = True
    out.append(("flash planted: with the cap check turned off, the US$14.50 case goes to Flash (caught)", b["builder"] == "flash", str(b)))
    out.append(("flash: a Flash build session is not Fable time", session_builder({"role": "build", "builder": "flash", "model": "Claude Opus 5.5 (session); builder DeepSeek V4.1 Flash"}) == "flash"
                and fable_hours({"sessions": [{"role": "build", "builder": "flash", "start": "2026-12-09T06:00:00+01:00", "end": "2026-12-09T08:00:00+01:00"}]},
                                t("2026-12-09T05:00:00+01:00"), now) == 0, ""))
    ustop = {"run": "hb-u", "role": "build", "step": "A4a", "claimed": "2026-12-09T08:00:00+01:00", "found": "2026-12-09T09:44:00+01:00", "lease": "dead"}
    b = choose_builder(S({"A4a": {"attempt_builder": {"attempt": 1, "builder": "flash"}}}, unclean_stops=[ustop]), "A4a", [{"at": t("2026-12-09T07:50:00+01:00"), "percent": 40}], now)
    out.append(("flash planted: an unclean Flash build is not Fable time (PF stays 40)", b["PF"] == 40.0, str(b)))
    # REVIEW-LANDING-1 findings 2 and 3: unavailable Flash set aside for the week; unpriced Flash runs counted
    case("flash: a look step's first attempt is Flash too (his pick A, 10 Dec 16:08)", S(flash=FB(look_steps=["A4a"])), "A4a", "flash", "first attempt on Flash")
    case("flash: the second attempt after a failed Flash attempt is Flash again (his pick 9 Dec 21:29)", S({"A4a": {"attempts": 2, "attempt_builder": {"attempt": 1, "builder": "flash"}}}), "A4a", "flash")
    case("flash planted: the third attempt (after two failed Flash attempts) is Opus, never Fable", S({"A4a": {"attempts": 3, "attempt_builder": {"attempt": 2, "builder": "flash"}}}), "A4a", "opus", "never Fable")
    case("flash: a second attempt that began on Fable stays Fable (A6, 9 Dec)", S({"A4a": {"attempts": 2, "attempt_builder": {"attempt": 2, "builder": "fable"}}}), "A4a", "fable")
    case("flash planted: a look step's third attempt (after two Flash attempts) is Fable, not Opus", S({"A4a": {"attempts": 3, "attempt_builder": {"attempt": 2, "builder": "flash"}}}, flash=FB(look_steps=["A4a"])), "A4a", "fable", "last resort")
    case("flash: with his look_fallback opus set until after now, a look step's third attempt is Opus (15 Dec 08:17)", S({"A4a": {"attempts": 3, "attempt_builder": {"attempt": 2, "builder": "flash"}}}, flash=FB(look_steps=["A4a"], look_fallback={"builder": "opus", "until": "2026-12-21T13:00:00+01:00"})), "A4a", "opus", "weekly limit")
    case("flash planted: a look_fallback opus that has lapsed gives Fable again", S({"A4a": {"attempts": 3, "attempt_builder": {"attempt": 2, "builder": "flash"}}}, flash=FB(look_steps=["A4a"], look_fallback={"builder": "opus", "until": "2026-12-01T13:00:00+01:00"})), "A4a", "fable", "last resort")
    case("flash: a look step whose attempt began on Fable keeps Fable (C6, 10 Dec)", S({"A4a": {"attempts": 1, "attempt_builder": {"attempt": 1, "builder": "fable"}}}, flash=FB(look_steps=["A4a"])), "A4a", "fable")
    case("flash: a functional step's third attempt is still Opus", S({"A4a": {"attempts": 3, "attempt_builder": {"attempt": 2, "builder": "flash"}}}, flash=FB(look_steps=["B9"])), "A4a", "opus", "never Fable")
    na = {"run": "hb-na", "role": "build", "step": "A4a", "start": "2026-12-09T07:00:00+01:00", "end": "2026-12-09T07:05:00+01:00", "did": "Flash builder not available: HTTP 402"}
    case("flash planted: one 'Flash builder not available' within 90 minutes skips Flash for the next slice (Opus builds)", S(sessions=[dict(na, start="2026-12-09T09:00:00+01:00")]), "A4a", "opus", "not available")
    case("flash: one 'not available' three hours ago no longer counts (15 Dec, the fairness review)", S(sessions=[na]), "A4a", "flash")
    case("flash planted: two 'not available' in a row this week set Flash aside (Opus builds)", S(sessions=[dict(na, run="hb-na0", start="2026-12-09T05:00:00+01:00"), na]), "A4a", "opus", "not available")
    case("flash: a Flash slice between two 'not available' sessions breaks the row", S(sessions=[dict(na, run="hb-na0", start="2026-12-09T05:00:00+01:00"), {"run": "hb-ok", "role": "build", "step": "A4a", "builder": "flash", "start": "2026-12-09T06:00:00+01:00", "did": "A4a slice"}, na]), "A4a", "flash")
    case("flash: the advisor's available_again after it brings Flash back", S(sessions=[dict(na, start="2026-12-09T09:00:00+01:00")], flash=FB(available_again="2026-12-09T09:30:00+01:00")), "A4a", "flash")
    case("flash: last week's 'not available' does not count", S(sessions=[dict(na, start="2026-12-04T07:00:00+01:00")]), "A4a", "flash")
    fsess = {"run": "hb-f", "role": "build", "step": "A4a", "builder": "flash", "start": "2026-12-09T06:00:00+01:00", "end": "2026-12-09T07:00:00+01:00", "did": "A4a slice 1"}
    spent, one, n = flash_spend(S(sessions=[fsess], flash=FB(cap_dollars=15, slices=[sl("2026-12-08T10:00:00+01:00", 14.2)])), now)
    out.append(("flash planted: a Flash session with no priced slice counts US$1.00 (14.20 + 1.00)", abs(spent - 15.2) < 1e-9 and n == 2, "%s %s %s" % (spent, one, n)))
    case("flash planted: ... so the next slice would pass the cap and Opus builds", S(sessions=[fsess], flash=FB(slices=[sl("2026-12-08T10:00:00+01:00", 13.5)])), "A4a", "opus", "would pass")
    priced = dict(fsess); spent2, _, _ = flash_spend(S(sessions=[priced], flash=FB(slices=[dict(sl("2026-12-09T06:30:00+01:00", 0.3), run="hb-f")])), now)
    out.append(("flash: a Flash session whose run is priced is not counted twice", abs(spent2 - 0.3) < 1e-9, str(spent2)))
    uf = {"run": "hb-uf", "role": "build", "step": "A4a", "claimed": "2026-12-09T08:00:00+01:00", "found": "2026-12-09T09:44:00+01:00", "lease": "dead"}
    spent3, _, _ = flash_spend(S({"A4a": {"attempt_builder": {"attempt": 1, "builder": "flash"}}}, unclean_stops=[uf]), now)
    out.append(("flash planted: an unclean Flash stop with no priced slice counts US$1.00", abs(spent3 - 1.0) < 1e-9, str(spent3)))
    for name, ok, info in out:
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else " (" + info + ")"))
    return len(out), sum(1 for _, ok, _ in out if not ok)


def builder_selftest():
    """The builder line (FABLE-PLAN-1): the projection, the guard, the trial, rescues and spare, with planted cases."""
    import shutil, tempfile
    now = t("2026-12-09T10:00:00+01:00")  # a Wednesday; the reset was Monday 7 Dec 13:00
    fr = lambda at, p: {"at": t("2026-12-09T%s:00+01:00" % at), "percent": p}
    fsess = lambda a, b: {"run": "r", "role": "build", "step": "A1", "start": "2026-12-09T%s:00+01:00" % a, "end": "2026-12-09T%s:00+01:00" % b, "builder": "fable"}
    steps = [{"id": "A1", "mark": "first, Fable", "status": "green", "builder": "fable", "planned_hours": [0.9, 1.4]},
             {"id": "A2", "mark": "volume (trial), Opus", "status": "building", "builder": "opus, trial", "planned_hours": [0.7, 1.0], "attempts": 1},
             {"id": "A4a", "mark": "first, Fable", "status": "building", "builder": "fable", "planned_hours": [1.0, 1.4], "attempts": 1},
             {"id": "B7", "mark": "first, Fable", "status": "building", "builder": "opus, second trial, fable rescue", "planned_hours": [0.7, 1.1], "attempts": 1},
             {"id": "B9", "mark": "volume", "status": "building", "builder": "opus, fable rescue", "planned_hours": [0.7, 1.1], "attempts": 1},
             {"id": "C6", "mark": "first, Fable", "status": "building", "builder": "opus, fable rescue", "planned_hours": [0.8, 1.2], "attempts": 1}]
    def S(edit=None, **kw):
        st = {"state": "running", "steps": json.loads(json.dumps(steps)), "sessions": [], "fable": {"line": 95, "reserve": 15, "f": 7.0, "week_steps": ["A1", "A4a"]}}
        for s in st["steps"]:
            s.update((edit or {}).get(s["id"], {}))
        st.update(kw)
        return st
    out = []
    def case(name, state, step, fable, want, why=None):
        b = choose_builder(state, step, fable, now)
        ok = b["builder"] == want and (why is None or why in b["why"])
        out.append((name, ok, "%s: %s (PF %s, f %s; %s)" % (b["builder"], b["why"], b["PF"], b["f"], b["PF_why"])))
        return b
    case("builder: a step planned on Fable under the line is Fable (PF 40)", S(), "A4a", [fr("09:00", 40)], "fable", "planned")
    case("builder planted: PF over the line turns a Fable step to Opus (88 + one slice 9.3 >= 95)", S(), "A4a", [fr("09:30", 88)], "opus", "over its line")
    case("builder planted: an attempt begun on Fable still meets the guard", S({"A4a": {"attempt_builder": {"attempt": 1, "builder": "fable"}}}), "A4a", [fr("09:30", 90)], "opus", "over its line")
    case("builder: the trial (A2) is Opus at PF 0", S(), "A2", [fr("09:00", 0)], "opus", "trial")
    case("builder planted: the trial (A2) gets no rescue after a failed Opus attempt", S({"A2": {"attempts": 2, "attempt_builder": {"attempt": 1, "builder": "opus"}}}), "A2", [fr("09:00", 10)], "opus", "trial")
    case("builder: the second trial (B7) starts on Opus", S(), "B7", [fr("09:00", 10)], "opus", "planned")
    case("builder planted: a rescue after an Opus failure (B7 attempt 2) is Fable", S({"B7": {"attempts": 2, "attempt_builder": {"attempt": 1, "builder": "opus"}}}), "B7", [fr("09:00", 40)], "fable", "rescue")
    case("builder planted: a rescue the projection does not cover stays Opus (PF 88)", S({"B7": {"attempts": 2, "attempt_builder": {"attempt": 1, "builder": "opus"}}}), "B7", [fr("09:30", 88)], "opus", "rescue not covered")
    case("builder: an older state with no attempt_builder still rescues an Opus step on its second attempt", S({"B7": {"attempts": 2}}), "B7", [fr("09:00", 40)], "fable", "rescue")
    case("builder: a rescue attempt begun on Fable stays Fable on its next slice", S({"B7": {"attempts": 2, "attempt_builder": {"attempt": 2, "builder": "fable"}}}), "B7", [fr("09:00", 40)], "fable", "began on Fable")
    case("builder: an attempt begun on Opus stays Opus though planned Fable", S({"A4a": {"attempt_builder": {"attempt": 1, "builder": "opus"}}}), "A4a", [fr("09:00", 10)], "opus", "began on Opus")
    case("builder: a volume step before the trial's row is Fable (4.8)", S(), "B9", [fr("09:00", 10)], "fable", "before the trial")
    case("builder: a volume step after 'opus enough' is Opus", S(trial={"verdict": "opus enough"}), "B9", [fr("09:00", 10)], "opus", "planned")
    case("builder: spare gives a first-of-its-kind Opus step Fable (PF 20)", S(), "C6", [fr("09:00", 20)], "fable", "spare")
    case("builder: no spare when the week's Fable steps and the reserve need it (PF 70)", S(), "C6", [fr("09:00", 70)], "opus", "planned")
    case("builder planted: spare never goes to the second trial", S(), "B7", [fr("09:00", 0)], "opus", "planned")
    case("builder: a finding's mend (A4a-f1) takes its step's builder", S(), "A4a-f1", [fr("09:00", 20)], "fable", "planned")
    b = case("builder: a slice the guard turns to Opus keeps its attempt's model as Fable (review should-fix 2)", S(), "A4a", [fr("09:30", 88)], "opus", "over its line")
    out.append(("  ... its attempt is fable", b["attempt"] == "fable", str(b)))
    # review must-fix 1: a dead build slice writes no session line, so its unclean stop counts as Fable time
    global _COUNT_UNCLEAN_FABLE
    ustop = lambda step, run="hb-u": {"run": run, "role": "build", "step": step, "claimed": "2026-12-09T08:00:00+01:00", "found": "2026-12-09T09:44:00+01:00", "lease": "dead"}
    b = case("builder planted: an unclean Fable build since the newest reading raises PF (40 + 80 minutes x 7 = 49.3)", S(unclean_stops=[ustop("A4a")]), "A4a", [fr("07:50", 40)], "fable")
    out.append(("  ... PF is 49.3", b["PF"] == 49.3, str(b)))
    stamp = {"run": "hb-p", "role": "build", "step": "A4a", "claimed": "2026-12-09T08:00:00+01:00", "refreshed": "2026-12-09T08:40:00+01:00", "state": "alive"}
    pend = pending_unclean(S(), stamp, now)
    b = case("builder planted: the pending unclean build (the stamp's, not yet recorded) counts to its last refresh (40 + 40 minutes x 7)", with_pending(S(), pend), "A4a", [fr("07:50", 40)], "fable")
    out.append(("  ... PF is 44.7", b["PF"] == 44.7, str(b)))
    b = case("builder: an unclean build on a trial step (A2) is not Fable time", S(unclean_stops=[ustop("A2")]), "A4a", [fr("07:50", 40)], "fable")
    out.append(("  ... PF stays 40", b["PF"] == 40.0, str(b)))
    b = case("builder: an unclean build whose attempt is recorded as Opus is not Fable time", S({"B7": {"attempt_builder": {"attempt": 1, "builder": "opus"}}}, unclean_stops=[ustop("B7")]), "A4a", [fr("07:50", 40)], "fable")
    out.append(("  ... PF stays 40", b["PF"] == 40.0, str(b)))
    _COUNT_UNCLEAN_FABLE = False
    try:
        b = choose_builder(S(unclean_stops=[ustop("A4a")]), "A4a", [fr("07:50", 40)], now)
    finally:
        _COUNT_UNCLEAN_FABLE = True
    out.append(("builder planted: with the unclean count turned off, the PF 49.3 case reads 40 (caught)", b["PF"] == 40.0, str(b)))
    # review should-fix 3: the newest Fable reading kept in STATE.json outlives the 40 rows a firing reads
    b = case("builder: fable.last_reading stands in when the rows hold no Fable reading (PF 60)", S(fable={"line": 95, "reserve": 15, "f": 7.0, "week_steps": ["A1", "A4a"], "last_reading": {"at": "2026-12-09T09:00+01:00", "percent": 60}}), "A4a", [], "fable")
    out.append(("  ... PF is 60.0 and f 7 (the kept reading is under 24 hours old)", b["PF"] == 60.0 and b["f"] == 7.0, str(b)))
    # the projection and f (1.2)
    b = case("builder planted: no Fable reading at all: PF from 0 at the reset, f 7 raised by half (2 Fable hours: 21)", S(sessions=[fsess("06:00", "08:00")]), "A4a", [], "fable")
    out.append(("  ... and its PF is 21.0, f 10.5", b["PF"] == 21.0 and b["f"] == 10.5, str(b)))
    two = [fsess("02:00", "04:00"), fsess("04:00", "06:00")]
    b = case("builder: one interval measured (5 a Fable hour) gives the higher of it and 7", S(sessions=two[:1]), "A4a", [fr("02:00", 20), fr("04:00", 30)], "fable")
    out.append(("  ... f is 7", b["f"] == 7.0, str(b)))
    b = case("builder: two intervals measured (5, then 2) give the newest, 2", S(sessions=two), "A4a", [fr("02:00", 20), fr("04:00", 30), fr("06:00", 34)], "fable")
    out.append(("  ... f is 2 and PF 34 + 0 hours", b["f"] == 2.0 and b["PF"] == 34.0, str(b)))
    b = case("builder: a reading only 30 Fable minutes after the last is not an interval (f 7)", S(sessions=[fsess("02:00", "02:30")]), "A4a", [fr("02:00", 20), fr("02:30", 26)], "fable")
    out.append(("  ... f is 7", b["f"] == 7.0, str(b)))
    out.append(("builder: a session's builder read from its model text (8 Dec lines)",
                session_builder({"role": "build", "model": "Claude Opus 5.5 (session); builder Claude Fable 5.2 at maximum effort"}) == "fable"
                and session_builder({"role": "build", "builder_model": "Claude Fable 5.2, maximum effort"}) == "fable"
                and session_builder({"role": "build", "builder": "opus"}) == "opus" and session_builder({"role": "verify", "model": "Claude Opus 5.5"}) is None, ""))
    # the plan applied
    st = {"steps": [{"id": i, "mark": "first"} for i in ("A1", "A2", "A4a", "B7", "C2", "C2c")]}
    plan = {"steps": [{"id": "A1", "at7": "Fable", "score": 9, "week": 0}, {"id": "A2", "at7": "Opus (trial)", "score": 3, "week": 0},
                      {"id": "A4a", "at7": "Fable", "score": 10, "week": 0}, {"id": "B7", "at7": "Fable", "score": 6, "week": 2},
                      {"id": "C2", "at7": "Opus, Fable rescue", "score": 3, "week": 3}, {"id": "C2c", "at7": "Fable", "score": 5, "week": 3}]}
    apply_plan(plan, st, now)
    got = {s["id"]: s["builder"] for s in st["steps"]}
    out.append(("builder: the plan applied (A2 opus trial, B7 and C2c second trial with rescue, C2 opus with rescue; week W1 Fable steps A1 and A4a)",
                got == {"A1": "fable", "A2": "opus, trial", "A4a": "fable", "B7": "opus, second trial, fable rescue", "C2": "opus, fable rescue",
                        "C2c": "opus, second trial, fable rescue"} and st["fable"]["week_steps"] == ["A1", "A4a"] and st["fable"]["line"] == 95
                and st["fable"]["reserve"] == 15 and st["fable"]["week"] == "W1", json.dumps(st)[:300]))
    # the whole path: a build word with the Fable meter at 94 still prints build, then an Opus builder line
    tmp = tempfile.mkdtemp(prefix="ledger-hb-builder-")
    try:
        here = os.path.abspath(__file__)
        stp, sta, rws = (os.path.join(tmp, n) for n in ("STATE.json", "STAMP", "rows.json"))
        json.dump(S({"A2": {"status": "green"}, "A4a": {"slices_left": 3}}), open(stp, "w"))
        json.dump({"run": "x", "role": "build", "claimed": "2026-12-09T08:20:00+01:00", "refreshed": "2026-12-09T09:30:00+01:00", "state": "stopped"}, open(sta, "w"))
        json.dump([{"at": "2026-12-09T09:30:00+01:00", "text": "Hourly run. Allowance: 20% at 09:30. Fable: 94% at 09:30."}], open(rws, "w"))
        r = subprocess.run([sys.executable, here, "--state", stp, "--stamp", sta, "--readings", rws, "--now", now.isoformat()], capture_output=True, text=True)
        lines = r.stdout.splitlines()
        bl = [x for x in lines if x.startswith("builder: ")]
        out.append(("builder planted: the Fable meter at 94 never prints wait: the word is build and the builder line names Opus",
                    lines[:1] == ["build"] and len(bl) == 1 and bl[0].startswith("builder: opus, Claude Opus 5.5, attempt fable (Fable projected over its line"), r.stdout + r.stderr))
        r = subprocess.run([sys.executable, here, "--state", stp, "--stamp", sta, "--readings", rws, "--now", now.isoformat(), "--json"], capture_output=True, text=True)
        j = json.loads(r.stdout)
        out.append(("builder: the --json output carries the builder", j["word"] == "build" and j["builder"]["builder"] == "opus", r.stdout[:300]))
        bad_state = S({"A2": {"status": "green"}, "A4a": {"slices_left": 3}})
        bad_state["fable"]["f"] = "seven"  # planted: a malformed fable block
        json.dump(bad_state, open(stp, "w"))
        r = subprocess.run([sys.executable, here, "--state", stp, "--stamp", sta, "--readings", rws, "--now", now.isoformat()], capture_output=True, text=True)
        lines = r.stdout.splitlines()
        out.append(("builder planted: an error in the builder line still prints build, with Opus, the safe side",
                    r.returncode == 0 and lines[:1] == ["build"] and any(x.startswith("builder: opus, Claude Opus 5.5, attempt opus (the builder line failed") for x in lines), r.stdout + r.stderr))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    bad = 0
    for name, ok, got in out:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else "\n       " + got[:400]))
    return len(out), bad


def refs_selftest():
    """The trial refs: a scratch origin where the real refs say build and the trial refs say verify."""
    import shutil, tempfile
    tmp = tempfile.mkdtemp(prefix="ledger-hb-refs-")
    here = os.path.abspath(__file__)
    out = []
    try:
        origin, work = os.path.join(tmp, "o.git"), os.path.join(tmp, "w")
        g = lambda d, *a: subprocess.run(["git", "-C", d] + list(a), capture_output=True, text=True, check=True).stdout.strip()
        subprocess.run(["git", "init", "-q", "--bare", "-b", "main", origin], check=True)
        subprocess.run(["git", "clone", "-q", origin, work], check=True, capture_output=True)
        g(work, "config", "user.email", "t@example.invalid"); g(work, "config", "user.name", "t")
        def put(branch, path, obj):
            if subprocess.run(["git", "-C", work, "checkout", "-q", branch], capture_output=True).returncode:
                g(work, "checkout", "-q", "--orphan", branch)
                subprocess.run(["git", "-C", work, "rm", "-rqf", "."], capture_output=True)
            os.makedirs(os.path.join(work, "build"), exist_ok=True)
            json.dump(obj, open(os.path.join(work, path), "w"))
            g(work, "add", path); g(work, "commit", "-q", "-m", branch); g(work, "push", "-q", "origin", "HEAD:refs/heads/" + branch)
        now = "2026-12-09T10:00:00+01:00"
        stopped = {"run": "x", "role": "build", "claimed": "2026-12-09T08:42:00+01:00", "refreshed": "2026-12-09T09:30:00+01:00", "state": "stopped"}
        put("stage-1-build", "build/STATE.json", {"state": "running", "steps": [{"id": "A1", "status": "building", "slices_left": 3}]})
        put("stage-1-lease", "build/STAMP", stopped)
        put("stage-1-trial", "build/STATE.json", {"state": "running", "steps": [{"id": "T0", "status": "todo"}]})
        put("stage-1-trial-lease", "build/STAMP", stopped)
        rows = os.path.join(tmp, "rows.json")
        json.dump([{"at": "2026-12-09T08:00:00+01:00", "text": "Allowance: 20%"}], open(rows, "w"))
        def run(clone, extra=(), env=None):
            e = {k: v for k, v in os.environ.items() if not k.startswith("LEDGER_")}
            e.update(env or {})
            r = subprocess.run([sys.executable, here, "--repo", clone, "--readings", rows, "--now", now] + list(extra), capture_output=True, text=True, env=e)
            return r.returncode, (r.stdout.split() or [""])[0]
        fresh = lambda name: (subprocess.run(["git", "clone", "-q", "--no-checkout", origin, os.path.join(tmp, name)], check=True, capture_output=True), os.path.join(tmp, name))[1]
        trial = {"LEDGER_BUILD_REF": "stage-1-trial", "LEDGER_LEASE_REF": "stage-1-trial-lease"}
        out.append(("refs: no option reads the real refs (build)", run(fresh("c1")) == (0, "build")))
        out.append(("refs: the environment variables read the trial refs (verify)", run(fresh("c2"), env=trial) == (0, "verify")))
        out.append(("refs: the options read the trial refs (verify)", run(fresh("c3"), ["--build-ref", "stage-1-trial", "--lease-ref", "stage-1-trial-lease"]) == (0, "verify")))
        out.append(("refs planted: a trial build ref with the real lease is refused, nothing read", run(fresh("c4"), env={"LEDGER_BUILD_REF": "stage-1-trial"})[0] == 2))
        out.append(("refs planted: a trial pointed at stage-1-build is refused", run(fresh("c5"), env={"LEDGER_BUILD_REF": "stage-1-build", "LEDGER_LEASE_REF": "stage-1-trial-lease"})[0] == 2))
        live = dict(stopped, state="alive", claimed="2026-12-09T09:42:00+01:00", refreshed="2026-12-09T09:55:00+01:00")
        put("stage-1-trial-lease", "build/STAMP", live)
        out.append(("refs planted: the trial lease live, the real one stopped: the trial waits", run(fresh("c6"), env=trial) == (0, "wait")))
        out.append(("refs: the real refs still say build while the trial lease is live", run(fresh("c7")) == (0, "build")))
        subprocess.run(["git", "-C", work, "push", "-q", "origin", "--delete", "stage-1-trial-lease"], check=True, capture_output=True)
        out.append(("refs: the trial lease ref missing reads as not launched (wait)", run(fresh("c8"), env=trial) == (0, "wait")))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    bad = 0
    for name, ok in out:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name)
    return len(out), bad


def waited_row(word, why, now):
    """Advisor, 10 Dec: a wait left no trace, so three idle hours went unseen (the allowance fault). Every wait
    except a live lease leaves one row with its reason, keyed by the hour, so the advisor and the tracker see it."""
    if word != "wait" or str(why).startswith("the lease is live"):
        return []
    z = now.astimezone(ZURICH)
    return [("waited-%s" % z.strftime("%Y-%m-%d-%H"), "Build row. The build waited at %s: %s." % (z.strftime("%H:%M"), str(why)[:300]))]


def main():
    global _BUILDER_COMMITS
    a = sys.argv[1:]
    arg = lambda n: a[a.index(n) + 1] if n in a else None
    if "--selftest" in a:
        return selftest()
    if "--new-state" in a:
        print(json.dumps(new_state(arg("--new-state")), indent=1))
        return 0
    if "--apply-plan" in a:
        if not arg("--state"):
            print("refused: --apply-plan needs --state STATE.json")
            return 2
        plan, state = json.load(open(arg("--apply-plan"))), json.load(open(arg("--state")))
        changed = apply_plan(plan, state, t(arg("--now")) if arg("--now") else dt.datetime.now(ZURICH))
        with open(arg("--state"), "w") as fh:
            json.dump(state, fh, indent=1, ensure_ascii=False)
            fh.write("\n")
        print("applied: %d steps changed; fable block %s, week steps %s" % (len(changed), state["fable"]["week"], ", ".join(state["fable"]["week_steps"]) or "none"))
        return 0
    now = t(arg("--now")) if arg("--now") else dt.datetime.now(ZURICH)
    repo = arg("--repo") or "."
    try:
        build_ref, lease_ref = pick_refs(arg("--build-ref"), arg("--lease-ref"))
    except ValueError as e:
        print("refused: " + str(e))
        return 2
    if arg("--state") or arg("--stamp"):
        state = json.load(open(arg("--state"))) if arg("--state") and os.path.exists(arg("--state")) else None
        stamp = json.load(open(arg("--stamp"))) if arg("--stamp") and os.path.exists(arg("--stamp")) else None
    else:
        state = git_json(repo, "origin/" + build_ref, "build/STATE.json") if fetch_ref(repo, build_ref) else None
        stamp = git_json(repo, "origin/" + lease_ref, "build/STAMP") if fetch_ref(repo, lease_ref) else None
        wip = os.environ.get("LEDGER_WIP_PREFIX", "stage-1-wip/")

        def _commits(step, since, until):
            ref = wip + str(step)
            if not fetch_ref(repo, ref):
                return None
            r = subprocess.run(["git", "-C", repo, "log", "origin/" + ref, "--since=" + since, "--until=" + until, "--format=%h", "--"]
                               + BUILDER_PATHS, capture_output=True, text=True)
            return len([x for x in r.stdout.splitlines() if x.strip()]) if r.returncode == 0 else None
        _BUILDER_COMMITS = _commits
    rows = json.load(open(arg("--readings"))) if arg("--readings") else []
    if isinstance(rows, dict):
        rows = rows.get("rows") or rows.get("documents") or []
    word, why, out_rows = decide(state, stamp, readings_from_rows(rows), now)
    out_rows = list(out_rows) + waited_row(word, why, now)
    pend = pending_unclean(state, stamp, now) if state is not None and stamp is not None else None
    step = focus(word, why, state)
    builder = None
    if word == "build":  # after the word: the Fable meter never makes it wait
        eff = with_pending(state, pend) if pend else state
        try:
            builder = choose_builder(eff, step, fable_from_rows(rows), now)
        except Exception as e:  # never stop the word: Opus, the safe side for his Fable line
            builder = {"builder": "opus", "model": MODEL["opus"], "attempt": "opus", "why": "the builder line failed (%s: %s); Opus, the safe side" % (type(e).__name__, e),
                       "PF": None, "f": None, "PF_why": "not worked out"}
    if "--json" in a:
        print(json.dumps({"word": word, "why": why, "step": step, "builder": builder, "unclean": pend, "rows": out_rows}))
    else:
        print(word)
        print("why: " + why)
        print("step: " + step)
        if builder:
            print("builder: %s, %s, attempt %s (%s; %s)" % (builder["builder"], builder["model"], builder["attempt"], builder["why"], builder["PF_why"]))
        if pend:
            print("unclean: " + json.dumps(pend))
        for key, text in out_rows:
            print("row: %s | %s" % (key, text))
    return 0


if __name__ == "__main__":
    sys.exit(main())

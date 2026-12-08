#!/usr/bin/env python3
"""The conductor's one word (BUILD-METHOD 4.6): wait, gate, review, verify or build.

  python tools/lane/build/heartbeat.py --readings ROWS.json [--repo DIR] [--now ISO] [--json]
  python tools/lane/build/heartbeat.py --state STATE.json --stamp STAMP --readings ROWS.json [--now ISO]
  python tools/lane/build/heartbeat.py --new-state PROMPT.md > STATE.json      the launch state, every step todo
  python tools/lane/build/heartbeat.py --selftest
  Trial refs (the dry run, BUILD-METHOD 4.6): --build-ref REF --lease-ref REF, or the environment variables
  LEDGER_BUILD_REF and LEDGER_LEASE_REF (the options win). A trial names both, and neither may be stage-1-build or
  stage-1-lease, so a trial never reads the real state or claims the real lease (exit 2, nothing read).

It fetches origin's stage-1-build and stage-1-lease (each on its own, so one missing ref never hides the other), reads build/STATE.json and build/STAMP from them (or the
files given), and the readings the session read from his page (ROWS.json: the rows of the reports collection,
each {"at", "text"}; a reading is a row whose text holds "Allowance: N%", marked build only when it also holds
"build only since the last reading: yes"). The first line printed is the word; lines after it starting "row:"
are rows for his page (each with a key the session uses to write it at most once a day). Nothing is written.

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
"found", "by", "lease", "checkpoints_since_handoff", "console_errors"}], "blocks_cleared": [{"step", "at", "why"}]}.

Unclean stops (4.6). A stamp neither live nor stopped (dead: not refreshed for 12 minutes; expired: claimed 55
minutes ago or more) is an unclean stop of the run, role and step it names. Until STATE.json holds that run in
unclean_stops, heartbeat.py counts it as if it did (and an unclean build as one of its attempt's slices) and prints
it on an "unclean:" line, so the session that takes the lease writes it there first. Three unclean stops in a row
on one step (none of that step's sessions ending cleanly between them, and no blocks_cleared entry for it after
them) block the build: wait, with a row naming the step, the roles and the last console errors recorded, unless
the side list has a task, which then runs alone. The advisor clears it with a blocks_cleared entry and a line in
DECISIONS.md. Output: the word, then "why:", "step:" (what the session claims the lease for), any "unclean:" line
and any "row:" lines.
"""
import datetime as dt, json, os, re, subprocess, sys
from zoneinfo import ZoneInfo

ZURICH = ZoneInfo("Europe/Zurich")
LIVE_REFRESH_MIN, EXPIRE_MIN = 12, 55
R_DEFAULT, CEILING, FALLBACK_CEILING = 12.0, 85.0, 75.0
FRESH_H, FALLBACK_MAX_H = 24, 96
REVIEW_EVERY_MIN, BREAKER_EVENTS, WAIT_H = 120, 3, 24
UNCLEAN_IN_A_ROW = 3
WORK_ROLES = ("build", "verify", "review", "gate")
REAL_BUILD, REAL_LEASE = "stage-1-build", "stage-1-lease"
_COUNT_UNCLEAN = True  # the selftest turns it off once, as its planted fault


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
        return R_DEFAULT, "no build-only interval measured yet"
    if len(rates) >= 2 and rates[-1] > R_DEFAULT and rates[-2] > R_DEFAULT:
        return rates[-1], "two build-only intervals in a row above 12"
    return min(rates[-1], R_DEFAULT), "newest build-only interval"


def allowance(state, readings, now):
    """(ok, why, rows)."""
    reset = last_reset(now)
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
        ok = P + R_DEFAULT < FALLBACK_CEILING
        return ok, "fallback (newest reading %s): P %.1f, P + 12 %s 75" % ("none" if newest_any is None else "%.0f h old" % age_h, P, "<" if ok else ">="), []
    if not counted:
        return False, "no reading since the reset of %s; the newest is %.0f hours old" % (reset.isoformat(), age_h), []
    r, why_r = burn_rate(state, counted)
    base = counted[-1]
    P = base["percent"] + session_hours(state, base["at"], now) * r
    ok = P + r < CEILING
    return ok, "P %.1f (reading %.0f%% + session hours x r %.1f, %s), P + r %s 85" % (P, base["percent"], r, why_r, "<" if ok else ">="), []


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
    return {"run": stamp.get("run"), "role": stamp.get("role"), "step": stamp.get("step"), "claimed": stamp["claimed"],
            "lease": how}


def with_pending(state, p):
    """STATE.json as it reads once the session that takes the lease has written the pending unclean stop: the stop
    in unclean_stops and, for a build, one more slice of its attempt used."""
    eff = json.loads(json.dumps(state))
    eff.setdefault("unclean_stops", []).append(dict(p, pending=True))
    if p.get("role") == "build":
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
    block = unclean_block(state)
    if block:
        step, run = block
        errs = next((u.get("console_errors") for u in reversed(run) if u.get("console_errors")), None)
        errs = "; ".join(errs) if isinstance(errs, list) else errs
        rows = [("blocked-unclean-%s-%s" % (step, run[-1].get("run")), "Build row. Blocked: %d unclean stops in a row on %s (%s). Last console errors: %s. The advisor clears it."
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
        ("no state yet", None, stopped, fresh, "wait"),
        ("a live lease", S(), dict(stopped, state="alive", refreshed="2026-12-09T09:55:00+01:00", claimed="2026-12-09T09:42:00+01:00"), fresh, "wait"),
        ("a lease claimed but not refreshed for 13 minutes is dead", S(), dict(stopped, state="alive", claimed="2026-12-09T09:42:00+01:00", refreshed="2026-12-09T09:47:00+01:00"), fresh, "build"),
        ("an expired lease (claimed 56 minutes ago)", S(), dict(stopped, state="alive", claimed="2026-12-09T09:04:00+01:00", refreshed="2026-12-09T09:59:00+01:00"), fresh, "build"),
        ("allowance: P + r over 85", S(sessions=[{"start": "2026-12-09T08:00:00+01:00", "end": "2026-12-09T10:00:00+01:00"}]), stopped, [rd("2026-12-09T08:00:00+01:00", 62)], "wait"),
        ("allowance: under 85 just", S(sessions=[{"start": "2026-12-09T08:00:00+01:00", "end": "2026-12-09T09:00:00+01:00"}]), stopped, [rd("2026-12-09T08:00:00+01:00", 60)], "build"),
        ("fallback: newest 30 h old, projected from it at 12 an hour under 75", S(), stopped, [rd("2026-12-08T04:00:00+01:00", 30)], "build"),
        ("fallback: newest 30 h old and P + 12 over 75", S(sessions=[{"start": "2026-12-08T05:00:00+01:00", "end": "2026-12-08T08:00:00+01:00"}]), stopped, [rd("2026-12-08T04:00:00+01:00", 30)], "wait"),
        ("fallback ends: newest 100 h old", S(), stopped, [rd("2026-12-05T06:00:00+01:00", 10)], "wait"),
        ("thrashing: three failure events since the last progress", S(failure_events=[{"at": "2026-12-09T0%d:00:00+01:00" % i, "what": "e%d" % i} for i in (1, 2, 3)]), stopped, fresh, "wait"),
        ("two failure events do not trip the breaker", S(failure_events=[{"at": "2026-12-09T0%d:00:00+01:00" % i, "what": "e%d" % i} for i in (1, 2)]), stopped, fresh, "build"),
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
    total = len(cases) + 4 + n_unclean + n_refs
    print("%d of %d hold" % (total - bad, total))
    return 1 if bad else 0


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
        ("unclean: an expired stamp (claimed 56 minutes ago, refreshed lately) is an unclean stop",
         S(unclean_stops=three[:2]), dict(dead, claimed="2026-12-09T09:04:00+01:00", refreshed="2026-12-09T09:56:00+01:00"), "wait", "blocked-unclean-A2"),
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


def main():
    a = sys.argv[1:]
    arg = lambda n: a[a.index(n) + 1] if n in a else None
    if "--selftest" in a:
        return selftest()
    if "--new-state" in a:
        print(json.dumps(new_state(arg("--new-state")), indent=1))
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
    rows = json.load(open(arg("--readings"))) if arg("--readings") else []
    if isinstance(rows, dict):
        rows = rows.get("rows") or rows.get("documents") or []
    word, why, out_rows = decide(state, stamp, readings_from_rows(rows), now)
    pend = pending_unclean(state, stamp, now) if state is not None and stamp is not None else None
    step = focus(word, why, state)
    if "--json" in a:
        print(json.dumps({"word": word, "why": why, "step": step, "unclean": pend, "rows": out_rows}))
    else:
        print(word)
        print("why: " + why)
        print("step: " + step)
        if pend:
            print("unclean: " + json.dumps(pend))
        for key, text in out_rows:
            print("row: %s | %s" % (key, text))
    return 0


if __name__ == "__main__":
    sys.exit(main())

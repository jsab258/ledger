#!/usr/bin/env python3
"""The conductor's one word (BUILD-METHOD 4.6): wait, gate, review, verify or build.

  python tools/lane/build/heartbeat.py --readings ROWS.json [--repo DIR] [--now ISO] [--json]
  python tools/lane/build/heartbeat.py --state STATE.json --stamp STAMP --readings ROWS.json [--now ISO]
  python tools/lane/build/heartbeat.py --new-state PROMPT.md > STATE.json      the launch state, every step todo
  python tools/lane/build/heartbeat.py --selftest

It fetches origin's stage-1-build and stage-1-lease, reads build/STATE.json and build/STAMP from them (or the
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
"before"}], "lab_notes": {"page_up": time, "arrived": bool}}.
"""
import datetime as dt, json, os, re, subprocess, sys
from zoneinfo import ZoneInfo

ZURICH = ZoneInfo("Europe/Zurich")
LIVE_REFRESH_MIN, EXPIRE_MIN = 12, 55
R_DEFAULT, CEILING, FALLBACK_CEILING = 12.0, 85.0, 75.0
FRESH_H, FALLBACK_MAX_H = 24, 96
REVIEW_EVERY_MIN, BREAKER_EVENTS, WAIT_H = 120, 3, 24


def t(s):
    d = dt.datetime.fromisoformat(s.replace("Z", "+00:00"))
    return d if d.tzinfo else d.replace(tzinfo=ZURICH)


def last_reset(now):
    """The weekly allowance reset: Monday 13:00 Europe/Zurich, worked out with the time zone."""
    z = now.astimezone(ZURICH)
    monday = (z - dt.timedelta(days=z.weekday())).replace(hour=13, minute=0, second=0, microsecond=0)
    return monday if monday <= z else monday - dt.timedelta(days=7)


def readings_from_rows(rows):
    out = []
    for r in rows:
        text = str(r.get("text", ""))
        m = re.search(r"Allowance:\s*(\d+(?:\.\d+)?)\s*%", text)
        if m and r.get("at"):
            out.append({"at": t(r["at"]), "percent": float(m.group(1)),
                        "build_only": bool(re.search(r"build only since the last reading:\s*yes", text, re.I))})
    return sorted(out, key=lambda x: x["at"])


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
    for prev, cur in zip(counted, counted[1:]):
        if not cur["build_only"]:
            continue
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


def decide(state, stamp, readings, now):
    rows = []
    if state is None or stamp is None:
        return "wait", "no STATE.json or no lease ref yet", [("wait-not-launched-%s" % now.astimezone(ZURICH).date(), "Build row. The build is not launched yet: no state or no lease.")]
    if lease_live(stamp, now):
        return "wait", "the lease is live (%s, %s)" % (stamp.get("run"), stamp.get("role")), rows
    st = state.get("state", "running")
    if st == "done" or st == "waiting for a reading" or (st == "blocked" and not state.get("side_list")):
        return "wait", "state: " + st, rows
    ok, why, arows = allowance(state, readings, now)
    if not ok:
        return "wait", "allowance: " + why, arows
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
            before = next((s for s in steps if s["id"] == h.get("before")), None)
            if before and before.get("status") == "todo":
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
    for s in state.get("side_list", []):
        if s.get("status") in ("red", "building") and s.get("slices_left", 1) > 0:
            return "build", "side task %s" % s.get("id"), rows
        if s.get("status") in ("todo", "ready"):
            return "verify", "side task %s" % s.get("id"), rows
    return "wait", "nothing to do", rows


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
            "lab_notes": {}, "readings_used": [], "shares_sum": round(sum(s["share"] for s in steps), 1)}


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
        ("done", S(state="done"), stopped, fresh, "wait"),
        ("blocked with an empty side list", S(state="blocked"), stopped, fresh, "wait"),
    ]
    bad = 0
    for name, state, stamp, readings, want in cases:
        word, why, _ = decide(state, stamp, readings, now)
        ok = word == want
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
    rows = readings_from_rows([{"at": "2026-12-07T16:32:00+01:00", "text": "Allowance: 14%. build only since the last reading: yes"}, {"at": "2026-12-07T17:00:00+01:00", "text": "Build row."}])
    ok = len(rows) == 1 and rows[0]["percent"] == 14 and rows[0]["build_only"]
    bad += not ok
    print(("ok   " if ok else "FAIL ") + "readings read from rows (one reading, build only)")
    total = len(cases) + 4
    print("%d of %d hold" % (total - bad, total))
    return 1 if bad else 0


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
    if arg("--state") or arg("--stamp"):
        state = json.load(open(arg("--state"))) if arg("--state") and os.path.exists(arg("--state")) else None
        stamp = json.load(open(arg("--stamp"))) if arg("--stamp") and os.path.exists(arg("--stamp")) else None
    else:
        subprocess.run(["git", "-C", repo, "fetch", "-q", "origin", "stage-1-build", "stage-1-lease"], capture_output=True)
        state = git_json(repo, "origin/stage-1-build", "build/STATE.json")
        stamp = git_json(repo, "origin/stage-1-lease", "build/STAMP")
    rows = json.load(open(arg("--readings"))) if arg("--readings") else []
    if isinstance(rows, dict):
        rows = rows.get("rows") or rows.get("documents") or []
    word, why, out_rows = decide(state, stamp, readings_from_rows(rows), now)
    if "--json" in a:
        print(json.dumps({"word": word, "why": why, "rows": out_rows}))
    else:
        print(word)
        print("why: " + why)
        for key, text in out_rows:
            print("row: %s | %s" % (key, text))
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Fill tracker.json's "steps" (the 60 steps in build order) from stage-1-build's build/STATE.json.

  python3 make_steps.py STATE.json tracker.json [COVERAGE-1.csv]

Each step: id, title, share, state (done, here, next, ahead, set aside) and who builds it, in plain words.
Flash gets the first try on every step from A4a on except the trials (his pick A, 8 Dec 2026)."""
import csv
import datetime
import glob
import os
import re
import json
import sys

SYSTEMS = [
    ("hands", "Moving, driving, fighting and guns"),
    ("labs", "The feel labs"),
    ("town", "The town: people's days, laws and rules"),
    ("story", "Story and people"),
    ("place", "The place"),
    ("look", "Look and sound"),
    ("ui", "Interface and the Ledger"),
    ("shape", "The game's shape and pacing"),
    ("tech", "Saving, speed and the machinery"),
]
BY_CHAPTER = {"1": "hands", "2": "town", "3": "story", "4": "place", "5": "look", "6": "ui", "7": "shape", "8": "tech", "9": "tech", "10": "tech"}


def system_of(row):
    """Which system a coverage row belongs to, from its blueprint home (else its first part's chapter)."""
    h = row.get("blueprint_home", "")
    parts = row.get("blueprint_parts", "").split()
    if "6.11" in h:
        return "labs"
    for key, sysid in (("BLUEPRINT-01-", "hands"), ("VERB-BOOK", "hands"), ("verbs.json", "hands"), ("COMBAT", "hands"),
                       ("INVENTORY", "hands"), ("BLUEPRINT-02-", "town"), ("BLUEPRINT-12", "town"), ("RULES-R", "town"),
                       ("BLUEPRINT-03-", "story"), ("ONE-SHOT", "story"), ("NEW-STORIES", "story"), ("SIGNATURE", "story"),
                       ("BLUEPRINT-04-", "place"), ("BLUEPRINT-05-", "look"), ("sounds.json", "look"),
                       ("BLUEPRINT-06-", "ui"), ("BLUEPRINT-07-", "shape"), ("GTA VI", "shape"), ("BLUEPRINT-08-", "tech"),
                       ("BLUEPRINT-09-", "tech"), ("TECH-PLAN", "tech"), ("FOUNDATION", "tech")):
        if key in h:
            return sysid
    for p in parts:
        head = p.split(".")[0]
        if head in BY_CHAPTER:
            return BY_CHAPTER[head]
        if p.startswith(("AX-",)):
            return "ui"
        if p.startswith(("CS-", "GV-", "GD-")):
            return "hands"
        if p.startswith(("L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8")):
            return "town"
    return "story" if row.get("kind") == "play story" else "tech"


def systems(coverage_path):
    tally = {k: [0, 0] for k, _ in SYSTEMS}
    for r in csv.DictReader(open(coverage_path, encoding="utf-8")):
        k = system_of(r)
        tally[k][1] += 1
        if r.get("status") == "green":
            tally[k][0] += 1
    return [{"id": k, "name": n, "done": tally[k][0], "total": tally[k][1]} for k, n in SYSTEMS]

HERE = ("red", "building", "ready", "verifying", "oracle flagged", "attempt failed", "escalated")


def who(step, flash_on, flash_from_seen, skip=(), look_last="Fable"):
    if step.get("held_for") == "the look job":
        # 16 Dec: Fable's look pass is done (15 Dec); Flash finishes it in the lane (SC6), then the F01 check (his 1A)
        return "Parked until next week's Fable run (after the 21 Dec reset), then the F01 check (his pick A, 16 Dec 17:06)"
    b = str(step.get("builder") or "").lower()
    ab = (step.get("attempt_builder") or {}).get("builder")
    if step.get("status") == "green":
        done_by = ab or b.split(",")[0].split()[0] if (ab or b) else ""
        return "built by " + {"fable": "Fable", "opus": "Opus", "flash": "Flash (DeepSeek)"}.get(done_by, done_by or "?")
    if "trial" in b:
        return "Opus (trial)"
    if flash_on and flash_from_seen:
        if ab == "fable" or ab == "opus":
            return "%s (this try)" % ab.capitalize()
        if step.get("id") in skip:  # a look step (the flash block's look_steps): Flash first, Fable as the last resort, his pick of 10 Dec 16:08
            return "Flash twice, then %s" % look_last  # this week Opus (flash.look_fallback, his pick A of 15 Dec 08:17)
        return "Flash twice, then Opus"  # his pick of 9 Dec 21:29: never Fable on a functional step
    return b.split(",")[0].capitalize() if b else ""


def look_last(fb):
    """The last resort on a look step: Fable, or the flash block's look_fallback builder while it holds."""
    lf = (fb or {}).get("look_fallback") or {}
    until = lf.get("until")
    if lf.get("builder") and until and datetime.datetime.now(datetime.timezone.utc) < datetime.datetime.fromisoformat(until):
        return lf["builder"].capitalize()
    return "Fable"


def _ts(x):
    return datetime.datetime.fromisoformat(x)


def reading_files(rows_dir):
    """The reading rows under rows_dir, at any depth (the build's ArtifactData query writes them under reports/;
    16 Dec 2026: the page said "No reading from your PC" because only the top level was searched)."""
    return glob.glob(os.path.join(rows_dir or "", "**", "*reading*.json"), recursive=True)


def row_of(f):
    """A row's fields, whether saved bare or as the database document ({"data": {...}})."""
    d = json.load(open(f, encoding="utf-8"))
    return d.get("data") if isinstance(d.get("data"), dict) else d


def readings_from(rows_dir):
    """The PC's reading rows ("Allowance: 71% at 08:14"), as (time, percent), oldest first."""
    out = []
    for f in reading_files(rows_dir):
        d = row_of(f)
        m = re.search(r"Allowance: (\d+)%", d.get("text", ""))
        if m and d.get("at"):
            out.append((_ts(d["at"]), int(m.group(1))))
    return sorted(out)


def eta(st, rows_dir, now, window_h=48, line=85, reset_wd=0, reset_h=13):
    """Finish estimate from measured speed: shares green in the last window_h hours (clock) and allowance points per
    share over the same window (all use of the account, the advisor's included); walked hour by hour, pausing at the
    week's line until Monday 13:00. Returns a dict for the tracker, every number from the real path."""
    greens = [(_ts(e["at"]), float(e.get("share") or 0)) for e in st.get("progress", []) if e.get("at")]
    done = sum(sh for _, sh in greens)
    left = 100.0 - done
    since = now - datetime.timedelta(hours=window_h)
    win = sum(sh for t, sh in greens if t >= since)
    rd = readings_from(rows_dir) if rows_dir else []
    a = [r for r in rd if r[0] >= since]
    if win <= 0 or len(a) < 2:
        return {"text": "Not measured yet: too few green steps or readings in the last %d hours." % window_h}
    per_h = win / window_h
    # points used: the rises between readings only, so a window across Monday's reset is not read as negative use
    pts = max(0.1, sum(max(0, b[1] - x[1]) for x, b in zip(a, a[1:])) / win)
    allow_now = rd[-1][1]

    def walk(rate):
        t, used, rem = now, allow_now, left
        while rem > 0 and t < now + datetime.timedelta(days=200):
            t += datetime.timedelta(hours=1)
            if t.weekday() == reset_wd and t.hour == reset_h:
                used = 0
            if used + rate * pts <= line:
                rem -= rate
                used += rate * pts
        return t
    mid, fast, slow = walk(per_h), walk(per_h * 1.3), walk(per_h * 0.7)
    f = lambda d: "%d %s" % (d.day, d.strftime("%b"))
    return {"text": "Around %s (range %s to %s)." % (f(mid), f(fast), f(slow)),
            "basis": ("From the last %d hours: %.1f shares green (%.2f an hour while running), about %.1f points of the "
                      "weekly allowance a share (all use of the account, mine included); the build waits at the week's "
                      "%d%% line until Monday 13:00, counted. %.1f of 100 done, %.1f to go. The range is that speed 30%% "
                      "faster or slower. Rough: %d green steps so far.") % (window_h, win, per_h, pts, line, done, left,
                                                                            len(greens)),
            "at": now.isoformat(timespec="minutes")}


WORDS = {"red": "tests written, building next", "building": "being built", "ready": "built, waiting for its check",
         "verifying": "being checked", "oracle flagged": "a test is being ruled on", "attempt failed": "failed its check, building again",
         "escalated": "on its last try"}


def held(rows_dir, now, fresh_min=90):
    """The newest row if it is a "waited-" row under fresh_min minutes old: (its time, its text), else None."""
    rows = []
    for f in glob.glob(os.path.join(rows_dir or "", "*.json")):
        try:
            d = json.load(open(f, encoding="utf-8"))
            rows.append((_ts(d["at"]), os.path.basename(f), d.get("text", "")))
        except (ValueError, KeyError, TypeError):
            continue
    if not rows:
        return None
    at, name, text = max(rows)
    if name.startswith("waited-") and (now - at).total_seconds() <= fresh_min * 60:
        return at, text
    return None


def last_reset(now):
    """Monday 13:00 Zurich (CET/CEST by the date; the tracker's times are written at +01:00)."""
    z = now.astimezone(datetime.timezone(datetime.timedelta(hours=1)))
    monday = (z - datetime.timedelta(days=z.weekday())).replace(hour=13, minute=0, second=0, microsecond=0)
    return monday if monday <= z else monday - datetime.timedelta(days=7)


def allowance_text(st, rows_dir, now, waiting):
    """The allowance line from the newest PC reading and the flash block's dollars since the reset."""
    rd = readings_from(rows_dir) if rows_dir else []
    fable = []
    for f in reading_files(rows_dir):
        d = row_of(f)
        m = re.search(r"Fable: (\d+)%", d.get("text", ""))
        if m and d.get("at"):
            fable.append((_ts(d["at"]), int(m.group(1))))
    fable.sort()
    reset = last_reset(now)
    parts = []
    if rd and rd[-1][0] >= reset:
        t, pc = rd[-1]
        tz = datetime.timezone(datetime.timedelta(hours=1))
        day = "" if t.astimezone(tz).date() == now.astimezone(tz).date() else t.astimezone(tz).strftime(" on %a")
        parts.append("This week: %d%% at %s%s (your PC's reading)" % (pc, t.astimezone(tz).strftime("%H:%M"), day)
                     + (", Fable %d%%" % fable[-1][1] if fable and fable[-1][0] >= reset else "") + ".")
    else:
        parts.append("No reading from your PC since Monday's reset yet.")
    parts.append("The build holds at the 85% line until Monday 13:00." if waiting and "allowance" in waiting[1] else
                 "The build holds back at the week's 85% line.")
    fb = st.get("flash") or {}
    if fb:
        spent = sum(float(x.get("dollars") or 0) for x in fb.get("slices", []) if x.get("at") and _ts(x["at"]) >= reset)
        cap = fb.get("cap_dollars")
        parts.append("The build's DeepSeek spend this week: about US$%.2f%s." % (spent, " (cap US$%g)" % cap if cap else ""))
    return " ".join(parts)


def auto_text(st, tr, rows_dir=None):
    """status, now and next written from STATE.json alone, so a session can refresh the page with no advisor."""
    steps = st.get("steps", [])
    green = [x for x in steps if x.get("status") == "green"]
    prog = st.get("progress", [])
    last = prog[-1] if prog else {}
    title = {x.get("id"): x.get("title", "") for x in steps}
    when = str(last.get("at", ""))[11:16]
    tr["status"] = "Stage 1 build running. %d of %d steps green (%s of 100 shares). Latest: %s, %s, green at %s." % (
        len(green), len(steps), tr.get("done"), last.get("step", "-"), title.get(last.get("step"), ""), when or "-")
    cur = next((x for x in steps if x.get("status") in WORDS), None)
    if cur:
        abd = cur.get("attempt_builder") or {}
        ab = abd.get("builder") if int(abd.get("attempt") or 0) == int(cur.get("attempts") or 1) else None  # never the last try's builder for a new try
        tr["now"] = "%s, %s: %s (try %s%s, %s building sessions so far)." % (cur["id"], cur.get("title", ""), WORDS[cur["status"]],
                     cur.get("attempts") or 1, (" on " + {"fable": "Fable", "opus": "Opus", "flash": "Flash"}.get(ab, ab)) if ab else "",
                     cur.get("slices") or 0)
    after = [x for x in steps if x.get("status") not in ("green", "set aside") and not x.get("held_for") and x is not cur][:3]
    if after:
        tr["next"] = "Then " + ", ".join("%s %s" % (x["id"], x.get("title", "")) for x in after) + ". Your first test: the labs page after B9."
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=1)))
    w = held(rows_dir, now) if rows_dir else None
    if w:  # the build is waiting (advisor, 11 Dec: the page said "running" all night while the build was held)
        tr["status"] = tr["status"].replace("Stage 1 build running.", "Stage 1 build waiting.")
        why = "at the week's 85% allowance line, until Monday 13:00 or a raised line" if "allowance" in w[1] else "for its next start (see the build rows)"
        tr["now"] = tr.get("now", "").replace(": being built (", ": paused (").rstrip(".") + ", held " + why + "."
    if rows_dir:
        tr["allowance"] = allowance_text(st, rows_dir, now, w)
    tr["updated"] = now.isoformat(timespec="minutes")


def main(state_path, tracker_path):
    st = json.load(open(state_path, encoding="utf-8"))
    tr = json.load(open(tracker_path, encoding="utf-8"))
    fb = st.get("flash") or {}
    first = fb.get("from_step") or "A4a"
    out, seen, nxt = [], False, False
    for s in st.get("steps", []):
        if s.get("id") == first:
            seen = True
        status = s.get("status")
        if s.get("held_for"):  # set aside for another job, not failed (C6 and C7 for the look job, his A of 15 Dec 15:48)
            state = "here"
        elif status == "green":
            state = "done"
        elif status == "red" and not s.get("slices") and not s.get("builder_minutes") and not s.get("attempt_builder"):
            # tests written ahead of the build, nothing built yet (B2, B3, B4, B6 opened 16 Dec 01:13): not "here"
            state, nxt = ("next", True) if not nxt else ("ahead", nxt)
        elif status in HERE:
            state = "here"
        elif status == "set aside":
            state = "set aside"
        elif not nxt:
            state, nxt = "next", True
        else:
            state = "ahead"
        out.append({"id": s.get("id"), "title": s.get("title", ""), "share": s.get("share", 0), "state": state,
                    "who": who(s, bool(fb), seen, tuple((fb or {}).get("look_steps") or (fb or {}).get("skip_steps") or ()), look_last(fb))})
    tr["steps"] = out
    if len(sys.argv) > 3:
        tr["systems"] = systems(sys.argv[3])
    if len(sys.argv) > 4:  # the reading rows' folder (ArtifactData query of his page's "reports", out_dir)
        now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=1)))
        tr["eta"] = eta(st, sys.argv[4], now)
    tr["done"] = round(sum(float(e.get("share") or 0) for e in st.get("progress", [])), 1)
    if "--auto" in sys.argv:  # the build itself updates the page at each green (advisor, 10 Dec: he kept having to ask)
        auto_text(st, tr, sys.argv[4] if len(sys.argv) > 4 else None)
    json.dump(tr, open(tracker_path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print("%d steps, %d done" % (len(out), sum(1 for x in out if x["state"] == "done")))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

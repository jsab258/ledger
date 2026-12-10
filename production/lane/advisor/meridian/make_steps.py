#!/usr/bin/env python3
"""Fill tracker.json's "steps" (the 60 steps in build order) from stage-1-build's build/STATE.json.

  python3 make_steps.py STATE.json tracker.json [COVERAGE-1.csv]

Each step: id, title, share, state (done, here, next, ahead, set aside) and who builds it, in plain words.
Flash gets the first try on every step from A4a on except the trials (his pick A, 8 Dec 2026)."""
import csv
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


def who(step, flash_on, flash_from_seen, skip=()):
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
        if step.get("id") in skip:  # a look or feel step (the flash block's skip_steps): Fable at maximum, his pick of 9 Dec
            return "Fable at maximum"
        return "Flash twice, then Opus"  # his pick of 9 Dec 21:29: never Fable on a functional step
    return b.split(",")[0].capitalize() if b else ""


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
        if status == "green":
            state = "done"
        elif status in HERE:
            state = "here"
        elif status == "set aside":
            state = "set aside"
        elif not nxt:
            state, nxt = "next", True
        else:
            state = "ahead"
        out.append({"id": s.get("id"), "title": s.get("title", ""), "share": s.get("share", 0), "state": state,
                    "who": who(s, bool(fb), seen, tuple((fb or {}).get("skip_steps") or ()))})
    tr["steps"] = out
    if len(sys.argv) > 3:
        tr["systems"] = systems(sys.argv[3])
    json.dump(tr, open(tracker_path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print("%d steps, %d done" % (len(out), sum(1 for x in out if x["state"] == "done")))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

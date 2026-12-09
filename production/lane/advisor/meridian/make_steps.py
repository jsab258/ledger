#!/usr/bin/env python3
"""Fill tracker.json's "steps" (the 60 steps in build order) from stage-1-build's build/STATE.json.

  python3 make_steps.py STATE.json tracker.json

Each step: id, title, share, state (done, here, next, ahead, set aside) and who builds it, in plain words.
Flash gets the first try on every step from A4a on except the trials (his pick A, 8 Dec 2026)."""
import json
import sys

HERE = ("red", "building", "ready", "verifying", "oracle flagged", "attempt failed", "escalated")


def who(step, flash_on, flash_from_seen):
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
        return "Flash first, then " + ("Opus" if b.startswith("opus") else "Fable")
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
                    "who": who(s, bool(fb), seen)})
    tr["steps"] = out
    json.dump(tr, open(tracker_path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print("%d steps, %d done" % (len(out), sum(1 for x in out if x["state"] == "done")))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

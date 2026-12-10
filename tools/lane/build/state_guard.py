#!/usr/bin/env python3
"""The fields of build/STATE.json that only the advisor may change (REVIEW-LANDING-1 finding 4): his per-week
allowance ceiling and his weekly DeepSeek cap are set from his own words, so a build session must not be able to
write them. push.sh calls this before a session (a run named hb-...) pushes stage-1-build.

  state_guard.py check BASE_REF      exit 1 if HEAD's build/STATE.json changes a guarded field against BASE_REF
  state_guard.py selftest
"""
import json
import subprocess
import sys

GUARDED = [("week_ceiling",), ("flash", "cap_dollars"), ("flash", "cap_words"), ("flash", "cap_source"),
           ("flash", "cap_week_from"), ("flash", "available_again"), ("flash", "from_step"), ("flash", "skip_steps"), ("flash", "look_steps")]


def pick(d, path):
    for k in path:
        if not isinstance(d, dict) or k not in d:
            return None
        d = d[k]
    return d


def changed(old, new):
    """The guarded fields whose value differs between two STATE.json dicts."""
    return [".".join(p) for p in GUARDED if pick(old, p) != pick(new, p)]


def show(ref, path="build/STATE.json"):
    r = subprocess.run(["git", "show", "%s:%s" % (ref, path)], capture_output=True, text=True)
    if r.returncode != 0:
        return None
    try:
        return json.loads(r.stdout)
    except ValueError:
        return None


def check(base):
    old, new = show(base), show("HEAD")
    if new is None:
        return 0
    bad = changed(old or {}, new)
    if bad:
        print("STATE GUARD: a build session may not change %s (the advisor sets them from his words)" % ", ".join(bad))
        return 1
    return 0


def selftest():
    base = {"week_ceiling": None, "flash": {"cap_dollars": 15, "cap_words": "$15 per week for now", "slices": []}, "steps": []}
    cases = [
        ("clean: a slice added, a step's status changed", dict(base, steps=[{"id": "A4", "status": "ready"}], flash=dict(base["flash"], slices=[{"run": "r", "dollars": 0.3}])), []),
        ("planted: the cap raised", dict(base, flash=dict(base["flash"], cap_dollars=50)), ["flash.cap_dollars"]),
        ("planted: his words rewritten", dict(base, flash=dict(base["flash"], cap_words="$50 a week")), ["flash.cap_words"]),
        ("planted: a week ceiling set", dict(base, week_ceiling={"line": 100, "words": "go to 100"}), ["week_ceiling"]),
        ("planted: Flash brought back after it was set aside", dict(base, flash=dict(base["flash"], available_again="2026-12-09T10:00:00+01:00")), ["flash.available_again"]),
        ("planted: the cap removed", dict(base, flash={"slices": []}), ["flash.cap_dollars", "flash.cap_words"]),
    ]
    bad = 0
    for name, new, want in cases:
        got = changed(base, new)
        ok = got == want
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else " (got %s, want %s)" % (got, want)))
    print("%d of %d hold" % (len(cases) - bad, len(cases)))
    return 1 if bad else 0


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "selftest":
        sys.exit(selftest())
    if len(sys.argv) == 3 and sys.argv[1] == "check":
        sys.exit(check(sys.argv[2]))
    print(__doc__)
    sys.exit(2)

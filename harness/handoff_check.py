#!/usr/bin/env python3
"""The hand-off check (BUILD-METHOD 4.2: build/HANDOFF.json is validated against its schema at every slice's end;
4.5 point 7: a valid HANDOFF.json at every verification). The schema is harness/handoff.schema.json.

  python harness/handoff_check.py FILE [--step STEP]   check one hand-off; --step: it must be that step's
  python harness/handoff_check.py --selftest           a clean slice hand-off, a clean failure note and planted faults
Run it from the build branch's own files (the session's trusted copy), never from the builder's working copy.
Exit codes: 0 valid; 1 invalid (each error printed); 3 nothing checked (no file, or no jsonschema module).
A slice hand-off with no working_note (EFFICIENCY-1 change 3) is still valid, so hand-offs written before the note
existed still pass; it prints "NOTE: no working note" and build.md step 6 has the session write one.
"""
import copy, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCHEMA = os.path.join(HERE, "handoff.schema.json")


def validator():
    try:
        import jsonschema
    except ImportError:
        return None
    schema = json.load(open(SCHEMA, encoding="utf-8"))
    jsonschema.Draft202012Validator.check_schema(schema)
    return jsonschema.Draft202012Validator(schema)


def note_warning(doc):
    """A line when a slice hand-off has no working note, else None (a warning, never an error)."""
    if isinstance(doc, dict) and doc.get("kind") == "slice" and "working_note" not in doc:
        return "NOTE: no working note: the next slice's brief falls back to next_action and files_touched"
    return None


def check(doc, v, step=None):
    """The errors in one hand-off, each a line."""
    errs = ["%s: %s" % ("/".join(str(p) for p in e.absolute_path) or "(top)", e.message)
            for e in sorted(v.iter_errors(doc), key=lambda e: list(e.absolute_path))]
    if step is not None and isinstance(doc, dict) and doc.get("step") != step:
        errs.append("step: %r, but this is %s's branch" % (doc.get("step"), step))
    return errs


CLEAN_SLICE = {
    "kind": "slice", "step": "A1", "attempt": 1, "slice": 2, "run": "hb-20261208-0142-build", "model": "Claude Fable 5.2",
    "written": "2026-12-08T02:20:00+01:00", "status": "paused",
    "what_changed": ["the fixed 1/60 s logic step with its job queue (src/game/step.js)"],
    "files_touched": ["src/game/step.js", "data/tune.json", "test/drivers/A1/ticks.mjs"],
    "failing_oracles": [{"oracle": "test/oracles/A1/tick-budget.mjs", "last_error": "p99.9 5.1 ms over 6,000 ticks (limit 4 ms)"}],
    "open_items": {"not_designed": [], "cannots": [], "number_sources": [{"row": "tune.step.jobs_per_frame", "source": "builder's first value"}],
                   "proxies": [], "player_moments": []},
    "owed_art": [], "decision_lines": ["B-001"], "minutes": 31, "faults": [],
    "next_action": "move the crowd's path search off the logic step into the job queue, then rerun the tick budget",
}
CLEAN_NOTE = {
    "kind": "failure note", "step": "A4", "attempt": 1, "run": "hb-20261209-0442-verify", "model": "Claude Opus 5.5",
    "written": "2026-12-09T05:20:00+01:00", "check": "3 a second route (pad for keys)", "seed": 4417, "game_time": "Mon 07:12",
    "faults": [], "console_errors": [], "invariant": None, "last_screen": "Quay Street. Mickey's Cabs.",
    "screenshot": "build/diag/A4-route-P.png",
    "failing_oracles": [{"oracle": "test/oracles/A4/walk-to-door.mjs", "last_error": "the door prompt never shown by pad"}],
    "next_action": "the pad's use button reaches the door prompt; rerun A4's oracles by pad",
}


def selftest():
    v = validator()
    if v is None:
        print("NOTHING CHECKED: the jsonschema module is missing (pip install jsonschema==4.26.0)")
        return 3
    flagged = dict(copy.deepcopy(CLEAN_SLICE), status="oracle flagged")
    bad_word = dict(copy.deepcopy(CLEAN_SLICE), status="done")
    no_next = copy.deepcopy(CLEAN_SLICE)
    del no_next["next_action"]
    no_lens = copy.deepcopy(CLEAN_SLICE)
    del no_lens["open_items"]["player_moments"]
    fable_note = dict(copy.deepcopy(CLEAN_NOTE), model="Claude Fable 5.2")
    WN = {"built": ["the fixed step and its job queue"], "next": ["move the path search into the job queue"],
          "files": ["src/game/step.js: the step and queue"], "tests_ran": [{"test": "test/oracles/A1/run.mjs --only O2", "result": "fail, p99.9 5.1 ms"}]}
    with_note = dict(copy.deepcopy(CLEAN_SLICE), working_note=WN)
    note_no_next = dict(copy.deepcopy(CLEAN_SLICE), working_note={k: v_ for k, v_ in WN.items() if k != "next"})
    note_long = dict(copy.deepcopy(CLEAN_SLICE), working_note=dict(WN, built=["x" * 401]))
    note_many = dict(copy.deepcopy(CLEAN_SLICE), working_note=dict(WN, next=["step %d" % i for i in range(13)]))
    note_extra = dict(copy.deepcopy(CLEAN_SLICE), working_note=dict(WN, transcript="the whole context pasted"))
    note_no_screen = copy.deepcopy(CLEAN_NOTE)
    del note_no_screen["screenshot"]
    cases = [
        ("clean: a slice's hand-off", CLEAN_SLICE, None, True),
        ("clean: a verifier's failure note", CLEAN_NOTE, None, True),
        ("clean: a slice's hand-off by the Flash builder", dict(copy.deepcopy(CLEAN_SLICE), model="DeepSeek V4.1 Flash"), None, True),
        ("planted: a failure note by the Flash builder's model", dict(copy.deepcopy(CLEAN_NOTE), model="DeepSeek V4.1 Flash"), None, False),
        ("clean: an oracle flagged with its flag", dict(flagged, flagged_oracles=[{"oracle": "test/oracles/A1/x.mjs", "decision_line": "B-002"}]), None, True),
        ("planted: status oracle flagged with no flagged oracle", flagged, None, False),
        ("planted: a status word outside the three", bad_word, None, False),
        ("planted: no next action", no_next, None, False),
        ("planted: the lens card missing a list", no_lens, None, False),
        ("planted: a failure note by the builder's model", fable_note, None, False),
        ("planted: a failure note with no screenshot field", note_no_screen, None, False),
        ("planted: another step's hand-off on this branch", CLEAN_SLICE, "A2", False),
        ("clean: a slice's hand-off with its working note", with_note, None, True),
        ("planted: a working note with nothing next", note_no_next, None, False),
        ("planted: a working note line over 400 characters", note_long, None, False),
        ("planted: a working note of 13 next lines (short on purpose)", note_many, None, False),
        ("planted: a working note with a field the schema does not name", note_extra, None, False),
    ]
    bad = 0
    for name, doc, step, want in cases:
        errs = check(doc, v, step)
        ok = (not errs) == want
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else " (errors: %s)" % errs[:3]))
    warn = [("a slice with no note is warned of", note_warning(CLEAN_SLICE) is not None),
            ("a slice with its note is not", note_warning(with_note) is None),
            ("a failure note is not (it has no working note)", note_warning(CLEAN_NOTE) is None)]
    for name, ok in warn:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + "note warning: " + name)
    n = len(cases) + len(warn)
    print("%d of %d hold" % (n - bad, n))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if "--selftest" in a:
        return selftest()
    files = [x for i, x in enumerate(a) if not x.startswith("--") and (i == 0 or a[i - 1] != "--step")]
    step = a[a.index("--step") + 1] if "--step" in a else None
    if not files or not os.path.exists(files[0]):
        print("NOTHING CHECKED: no hand-off file" + (" at " + files[0] if files else ""))
        return 3
    v = validator()
    if v is None:
        print("NOTHING CHECKED: the jsonschema module is missing (pip install jsonschema==4.26.0)")
        return 3
    try:
        doc = json.load(open(files[0], encoding="utf-8"))
    except ValueError as e:
        print("INVALID: not JSON (%s)" % e)
        return 1
    errs = check(doc, v, step)
    for e in errs:
        print("INVALID: " + e)
    if not errs:
        print("VALID: %s, %s, attempt %s" % (doc.get("kind"), doc.get("step"), doc.get("attempt")))
        if note_warning(doc):
            print(note_warning(doc))
    return 1 if errs else 0


if __name__ == "__main__":
    sys.exit(main())

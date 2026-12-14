#!/usr/bin/env python3
"""The schema check of every door output (BUILD-METHOD 4.12, the door contract).

  python harness/door_check.py LOG [LOG ...]   check door logs and screen logs (JSON lines)
  python harness/door_check.py --selftest      planted faults on harness/fixtures/door/clean.jsonl

Each line is one door call ({call, args, answer, ms}) or one screen log frame ({log: "screen", realMs, ...}),
checked against harness/door-contract.schema.json. A screen log must run at four frames a second: two frames
more than 375 ms or less than 125 ms of real time apart fail, and frame numbers never go back.
Exit codes: 0 every line passes; 1 a line fails; 3 nothing checked (no lines, no file, or no jsonschema),
so a check that did not run never reads as one that passed.
"""
import copy, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCHEMA = os.path.join(HERE, "door-contract.schema.json")
CLEAN = os.path.join(HERE, "fixtures", "door", "clean.jsonl")
GAP_MAX_MS, GAP_MIN_MS = 375, 125


def validator():
    try:
        import jsonschema
    except ImportError:
        return None
    schema = json.load(open(SCHEMA, encoding="utf-8"))
    jsonschema.Draft202012Validator.check_schema(schema)
    return jsonschema.Draft202012Validator(schema)


def check_lines(lines, v, where="log"):
    """Problems in a list of parsed lines; [] when every line passes."""
    probs = []
    last = None
    for i, item in enumerate(lines, 1):
        errs = sorted(v.iter_errors(item), key=lambda e: list(e.absolute_path))
        if errs:
            # oneOf hides the useful reason: report the deepest one
            best = max(errs, key=lambda e: len(list(e.absolute_path)))
            deep = [best]
            while deep[-1].context:
                deep.append(max(deep[-1].context, key=lambda e: len(list(e.absolute_path))))
            e = deep[-1]
            probs.append("%s line %d: %s at %s" % (where, i, e.message[:200], "/".join(map(str, e.absolute_path)) or "top"))
            continue
        if isinstance(item, dict) and item.get("log") == "screen":
            if last is not None:
                gap = item["realMs"] - last["realMs"]
                if gap > GAP_MAX_MS or gap < GAP_MIN_MS:
                    probs.append("%s line %d: screen log gap %.0f ms (four a second wants 125 to 375)" % (where, i, gap))
                if item["screen"]["frame"] < last["screen"]["frame"]:
                    probs.append("%s line %d: frame went back (%d after %d)" % (where, i, item["screen"]["frame"], last["screen"]["frame"]))
            last = item
    return probs


def read_jsonl(path):
    out = []
    with open(path, encoding="utf-8") as f:
        for n, line in enumerate(f, 1):
            line = line.strip()
            if line:
                try:
                    out.append(json.loads(line))
                except ValueError as e:
                    out.append({"__unreadable__": "line %d: %s" % (n, e)})
    return out


def selftest(v):
    clean = read_jsonl(CLEAN)
    results = [("clean log passes", check_lines(clean, v) == [], check_lines(clean, v))]

    def plant(name, fn):
        bad = copy.deepcopy(clean)
        fn(bad)
        p = check_lines(bad, v)
        results.append((name, bool(p), p[:1]))

    def find(lines, call):
        return next(x for x in lines if x.get("call") == call)

    def first_log(lines):
        return [x for x in lines if x.get("log") == "screen"]

    plant("world position added to screen()'s people", lambda L: find(L, "screen")["answer"]["people"][0].update(xMetres=12.5))
    plant("a person's holdings added to a screen log frame", lambda L: first_log(L)[0]["screen"].update(holdings={"pocketPence": 500}))
    plant("a card state answered by control()", lambda L: find(L, "control")["answer"].update(cardState="open"))
    plant("an intent sent in place of a key", lambda L: find(L, "press")["args"].update(control="intent:walk_to_rank"))
    plant("a screen position outside the frame", lambda L: find(L, "places")["answer"]["places"][0]["at"].update(x=3.2))
    plant("a call outside the contract", lambda L: L.append({"call": "person", "args": {"id": "walsh"}, "answer": {}, "ms": 1}))
    plant("a silent sound with no heard time", lambda L: find(L, "mix")["answer"]["sounds"][0].pop("heardMs"))
    plant("the screen log skipping a second", lambda L: [x.update(realMs=x["realMs"] + 1000) for x in first_log(L)[1:]])
    plant("a frames call with no fps", lambda L: L.append({"call": "tick", "args": {"frames": 60}, "answer": {"ok": True, "frames": 60, "steps": 60}, "ms": 12}))
    plant("a steps call carrying untilSteps", lambda L: L.append({"call": "tick", "args": {"steps": 60, "untilSteps": 60}, "answer": {"ok": True, "steps": 60}, "ms": 12}))
    for name, ok, detail in results:
        print("%-48s %s %s" % (name, "caught/ok" if ok else "MISSED", ("| " + detail[0]) if detail and name != "clean log passes" else ""))
    return 0 if all(ok for _, ok, _ in results) else 1


def main(argv):
    v = validator()
    if v is None:
        print("NOTHING CHECKED: the jsonschema module is missing (pip install jsonschema==4.26.0)")
        return 3
    if argv[:1] == ["--selftest"]:
        return selftest(v)
    if not argv:
        print(__doc__)
        return 3
    probs, n = [], 0
    for path in argv:
        if not os.path.isfile(path):
            print("NOTHING CHECKED: no file " + path)
            return 3
        lines = read_jsonl(path)
        n += len(lines)
        probs += check_lines(lines, v, os.path.basename(path))
    if n == 0:
        print("NOTHING CHECKED: the logs hold no lines")
        return 3
    if probs:
        print("door outputs FAIL the contract (%d of %d lines):" % (len(probs), n))
        print("\n".join("  " + p for p in probs[:60]))
        return 1
    print("door outputs pass the contract: %d lines" % n)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

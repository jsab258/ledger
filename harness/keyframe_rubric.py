#!/usr/bin/env python3
"""The keyframe rubric's checker (BUILD-METHOD 4.5 and 4.12; harness/keyframe-rubric.json).

  python3 harness/keyframe_rubric.py check KEYFRAMES_DIR VERDICTS.json   a judged set: exit 0 when every rule holds
  python3 harness/keyframe_rubric.py --selftest                           the checker on planted faults

KEYFRAMES_DIR holds the keyframe sets harness/keyframes.mjs wrote (each SET/keyframes.json and its pictures).
VERDICTS.json is the judge's record (a review's build/REVIEWS/review-N.json or a gate's), with a "keyframes" list of
{"set", "n", "verdicts": {criterion: {"pass": bool, "why": str}}}. The rules:
  - each set keeps the count (5 to 8, the start first, an end or a failure standing for it) and its pictures exist;
  - every keyframe of every set named in the verdicts is judged, on all four criteria, each with a reason;
  - a machine fail stands: a judge's pass on a criterion the machine failed is refused;
  - the summary: every fail, machine or judge, listed as a finding to raise (the step that built it is the judge's call).
Built by verifier hb-20261208-1344-verify; frozen with harness/: only a verifier amends it, with an audit line.
"""
import json
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
RUBRIC = json.load(open(os.path.join(HERE, "keyframe-rubric.json"), encoding="utf-8"))
CRITERIA = [c["id"] for c in RUBRIC["criteria"]]
LO, HI = RUBRIC["count"]["min"], RUBRIC["count"]["max"]


def check(kdir, verdicts):
    problems, fails = [], []
    entries = verdicts.get("keyframes")
    if not isinstance(entries, list) or not entries:
        return ["the verdicts hold no keyframes list"], fails
    judged = {}
    for e in entries:
        if not isinstance(e, dict) or "set" not in e or "n" not in e:
            problems.append(f"a verdict entry without set and n: {str(e)[:80]}")
            continue
        key = (str(e["set"]), e["n"])
        if key in judged:
            problems.append(f"{key[0]} frame {key[1]} judged twice")
        judged[key] = e
    for s in sorted({k[0] for k in judged}):
        mpath = os.path.join(kdir, s, "keyframes.json")
        if not os.path.isfile(mpath):
            problems.append(f"set {s}: no keyframes.json")
            continue
        m = json.load(open(mpath, encoding="utf-8"))
        frames = m.get("frames") or []
        kinds = [f.get("kind") for f in frames]
        if not LO <= len(frames) <= HI:
            problems.append(f"set {s}: {len(frames)} keyframes, outside {LO} to {HI}")
        if not kinds or kinds[0] != "start":
            problems.append(f"set {s}: the first keyframe is not the start")
        if "end" not in kinds and "failure" not in kinds:
            problems.append(f"set {s}: no end keyframe and no failure standing for it")
        for f in frames:
            n = f.get("n")
            if not os.path.isfile(os.path.join(kdir, s, f.get("file", ""))):
                problems.append(f"set {s} frame {n}: its picture is missing")
            e = judged.pop((s, n), None)
            if e is None:
                problems.append(f"set {s} frame {n}: not judged")
                continue
            v = e.get("verdicts") or {}
            for c in CRITERIA:
                mc = (f.get("machine") or {}).get(c, {}).get("machine")
                jc = v.get(c)
                if not isinstance(jc, dict) or not isinstance(jc.get("pass"), bool):
                    problems.append(f"set {s} frame {n}: {c} not judged pass or fail")
                    continue
                if not str(jc.get("why", "")).strip():
                    problems.append(f"set {s} frame {n}: {c} judged with no reason")
                if mc == "fail" and jc["pass"]:
                    problems.append(f"set {s} frame {n}: {c} judged a pass where the machine failed it ({'; '.join(f['machine'][c]['why'])[:200]}); a machine fail stands")
                if mc == "fail" or not jc["pass"]:
                    why = "; ".join(f["machine"][c]["why"]) if mc == "fail" else str(jc.get("why", ""))
                    fails.append({"set": s, "n": n, "kind": f.get("kind"), "criterion": c, "by": "machine" if mc == "fail" else "judge", "why": why[:300]})
    for (s, n) in judged:
        problems.append(f"set {s} frame {n}: judged, but no such keyframe")
    return problems, fails


def _selftest():
    ok = True
    with tempfile.TemporaryDirectory() as d:
        def make_set(name, kinds, machine_fail=None):
            os.makedirs(os.path.join(d, name), exist_ok=True)
            frames = []
            for i, k in enumerate(kinds, 1):
                fn = f"{i:02d}-{k}.png"
                open(os.path.join(d, name, fn), "wb").write(b"\x89PNG")
                mach = {c: {"machine": "pass", "why": []} for c in CRITERIA}
                if machine_fail and machine_fail[0] == i:
                    mach[machine_fail[1]] = {"machine": "fail", "why": ["planted"]}
                frames.append({"n": i, "kind": k, "file": fn, "machine": mach})
            json.dump({"set": name, "frames": frames}, open(os.path.join(d, name, "keyframes.json"), "w"))
            return frames

        def verdict(name, frames, change=None):
            out = []
            for f in frames:
                v = {c: {"pass": True, "why": "seen"} for c in CRITERIA}
                out.append({"set": name, "n": f["n"], "verdicts": v})
            if change:
                change(out)
            return out

        cases = []
        fr = make_set("good", ["start", "checkpoint", "checkpoint", "checkpoint", "end"])
        cases.append(("a clean judged set passes", {"keyframes": verdict("good", fr)}, True, 0))
        fr2 = make_set("mfail", ["start", "checkpoint", "checkpoint", "checkpoint", "end"], machine_fail=(3, "interface_legible"))
        cases.append(("a judge overruling a machine fail is refused", {"keyframes": verdict("mfail", fr2)}, False, 1))

        def agree(o):
            o[2]["verdicts"]["interface_legible"] = {"pass": False, "why": "prompt cut at the right edge"}
        cases.append(("a machine fail the judge agrees with is a finding, not a problem", {"keyframes": verdict("mfail", fr2, agree)}, True, 1))
        fr3 = make_set("short", ["start", "checkpoint", "end"])
        cases.append(("a set of three is refused", {"keyframes": verdict("short", fr3)}, False, 0))
        fr4 = make_set("noend", ["start", "checkpoint", "checkpoint", "checkpoint", "checkpoint"])
        cases.append(("a set with no end is refused", {"keyframes": verdict("noend", fr4)}, False, 0))

        def drop(o):
            o.pop(1)
        cases.append(("an unjudged frame is refused", {"keyframes": verdict("good", fr, drop)}, False, 0))

        def noreason(o):
            o[0]["verdicts"]["people_grounded"] = {"pass": True, "why": " "}
        cases.append(("a verdict with no reason is refused", {"keyframes": verdict("good", fr, noreason)}, False, 0))

        def missing(o):
            del o[0]["verdicts"]["action_matches_state"]
        cases.append(("a criterion left out is refused", {"keyframes": verdict("good", fr, missing)}, False, 0))

        def judgefail(o):
            o[4]["verdicts"]["people_grounded"] = {"pass": False, "why": "Frank floats a hand above the quay"}
        cases.append(("a judge's fail is a finding", {"keyframes": verdict("good", fr, judgefail)}, True, 1))
        fr5 = make_set("failrun", ["start", "checkpoint", "checkpoint", "checkpoint", "failure"])
        cases.append(("a failure frame stands for the end", {"keyframes": verdict("failrun", fr5)}, True, 0))
        cases.append(("a missing picture is refused", {"keyframes": verdict("good", fr)}, False, 0, lambda: os.remove(os.path.join(d, "good", fr[1]["file"]))))
        for case in cases:
            name, v, want_ok, want_fails = case[:4]
            if len(case) > 4:
                case[4]()
            problems, fails = check(d, v)
            good = (not problems) == want_ok and len(fails) == want_fails
            ok &= good
            print(("PASS " if good else "FAIL ") + name + ("" if good else f": problems {problems} fails {fails}"))
    print(f"selftest {'held' if ok else 'failed'} ({len(cases)} cases)")
    return 0 if ok else 1


def main(argv):
    if argv[1:2] == ["--selftest"]:
        return _selftest()
    if len(argv) != 4 or argv[1] != "check":
        print(__doc__)
        return 2
    problems, fails = check(argv[2], json.load(open(argv[3], encoding="utf-8")))
    for p in problems:
        print("PROBLEM " + p)
    for f in fails:
        print(f"FAIL {f['set']} frame {f['n']} ({f['kind']}) {f['criterion']} by {f['by']}: {f['why']}")
    print(f"{len(problems)} problems, {len(fails)} rubric fails (each a finding)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

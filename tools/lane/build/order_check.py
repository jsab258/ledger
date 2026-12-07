#!/usr/bin/env python3
"""The ordering check (BUILD-METHOD 4.1): nothing is built on a system a later step makes. It fails when a part a
step's proving story or lab needs is built at a later step.

  python tools/lane/build/order_check.py [--coverage CSV] [--prompt MD] [--json]
  python tools/lane/build/order_check.py --selftest
Order: the prompt's step blocks, top to bottom. A story or lab is proved whole at the first step whose "Proves"
line names it bare or "whole" ("S02's way to the chapel" and "N05 branch 3" prove pieces); a lab grows over its
steps and is whole at the last step naming it. The parts it needs are
its coverage line's blueprint_parts (a story's or drill's line); each must be built at or before that step. Exit 0 clean; 1 a part built after the step that first needs it; 3 nothing read.
"""
import csv, json, os, re, shutil, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
BP = os.path.abspath(os.path.join(HERE, "..", "..", "..", "production", "lane", "build-plan"))
COVERAGE = os.path.join(BP, "COVERAGE-1.csv")
PROMPT = os.path.join(BP, "STAGE-1-PROMPT.md")


def proves_whole(line):
    """What a step proves whole: a story named bare ("S07", "S05, SM-08") or "X whole"; a lab named bare.
    "S02's way to the chapel" and "N05 branch 3" prove pieces, not the whole."""
    out = set()
    for m in re.finditer(r"\b([SN]\d{2})\b(?!'s)( branch)?", line):
        if not m.group(2):
            out.add(m.group(1))
    out |= set(re.findall(r"\b(lab-[a-z]+)\b(?!:)", line))
    if "S37 to S41" in line:
        out.add("S37-S41")
    return out


def check(coverage=COVERAGE, prompt=PROMPT):
    text = open(prompt, encoding="utf-8").read()
    order, whole = [], {}
    for m in re.finditer(r"^### ([A-D]\d+[a-z]?) .+?(?=^### |\Z)", text, re.M | re.S):
        sid = m.group(1)
        order.append(sid)
        pm = re.search(r"^Proves: (.+)$", m.group(0), re.M)
        for x in proves_whole(pm.group(1) if pm else ""):
            if x.startswith("lab-"):
                whole[x] = sid  # a lab grows over its steps (B8, B8b, B8c): whole at the last one naming it
            else:
                whole.setdefault(x, sid)  # a story: the first step that proves it whole
    pos = {x: i for i, x in enumerate(order)}
    rows = list(csv.DictReader(open(coverage, encoding="utf-8")))
    built = {}
    for r in rows:
        if r.get("built_in_step") in pos:
            built.setdefault(r["id"], r["built_in_step"])
    fails = []
    for r in rows:
        if r["kind"] not in ("play story", "new play story", "lab", "lab drill") and not r["id"].startswith("lab-"):
            continue
        x = r["id"] if r["id"] in whole else (r.get("proved_by") or "")
        if x not in whole:
            continue
        t = whole[x]
        for part in re.split(r"[\s,]+", r.get("blueprint_parts") or ""):
            b = built.get(part)
            if b and pos[b] > pos[t]:
                fails.append("%s, proved whole at %s, needs %s, which is built later at %s" % (x, t, part, b))
    return {"steps": len(order), "lines": len(rows), "fails": sorted(set(fails))}


def order_pos(step, _cache={}):
    if not _cache:
        text = open(PROMPT, encoding="utf-8").read()
        for i, m in enumerate(re.finditer(r"^### ([A-D]\d+[a-z]?) ", text, re.M)):
            _cache[m.group(1)] = i
    return _cache.get(step, 999)


def selftest():
    results = []
    real = check()
    known = set(real["fails"])
    print("the real coverage and prompt: %d lines, %d steps, %d failures (findings, listed by a plain run)" % (real["lines"], real["steps"], len(known)))
    tmp = tempfile.mkdtemp(prefix="order-")
    try:
        rows = list(csv.DictReader(open(COVERAGE, encoding="utf-8")))
        fields = list(rows[0].keys())
        s01 = next(r for r in rows if r["id"] == "S01")
        need = [x for x in s01["blueprint_parts"].split() if any(r["id"] == x and r["built_in_step"].startswith(("A", "B")) for r in rows)][0]
        i = next(k for k, r in enumerate(rows) if r["id"] == need)
        rows[i]["built_in_step"] = "C30"
        p = os.path.join(tmp, "c.csv")
        with open(p, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=fields)
            w.writeheader()
            w.writerows(rows)
        r = check(coverage=p)
        new = [x for x in r["fails"] if x not in known]
        results.append(("planted: a part S01 needs (%s) moved to C30" % need, any(need in x and "C30" in x for x in new), new[:2]))
        # the clean control: the real coverage with each flagged part built at the step that proves its story
        rows2 = list(csv.DictReader(open(COVERAGE, encoding="utf-8")))
        for f in real["fails"]:
            m = re.match(r"(\S+), proved whole at (\S+), needs (\S+), which", f)
            for r2 in rows2:
                if r2["id"] == m.group(3):
                    r2["built_in_step"] = m.group(2) if order_pos(m.group(2)) < order_pos(r2["built_in_step"]) else r2["built_in_step"]
        p2 = os.path.join(tmp, "control.csv")
        with open(p2, "w", newline="", encoding="utf-8") as f2:
            w2 = csv.DictWriter(f2, fieldnames=fields)
            w2.writeheader()
            w2.writerows(rows2)
        r2 = check(coverage=p2)
        results.append(("clean control (the flagged parts built at their story's step) passes", not r2["fails"], r2["fails"][:2]))
        # a prompt where S02's first proof is moved before the step that builds its parts
        ptext = open(PROMPT, encoding="utf-8").read()
        pp = os.path.join(tmp, "p.md")
        open(pp, "w", encoding="utf-8").write(ptext.replace("Proves: no story.", "Proves: S01.", 1))
        r = check(prompt=pp)
        new = [x for x in r["fails"] if x not in known]
        results.append(("planted: S01 proved at the first step, before its parts are built", any(x.startswith("S01, proved whole at A1") for x in new), new[:2]))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    bad = 0
    for name, ok, got in results:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else "\n       %s" % (got,)))
    print("%d of %d hold" % (len(results) - bad, len(results)))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if "--selftest" in a:
        return selftest()
    arg = lambda n, d: a[a.index(n) + 1] if n in a else d
    cov, pr = arg("--coverage", COVERAGE), arg("--prompt", PROMPT)
    if not (os.path.exists(cov) and os.path.exists(pr)):
        print("ORDER CHECK: nothing read")
        return 3
    r = check(cov, pr)
    if "--json" in a:
        print(json.dumps(r, indent=1))
    for f in r["fails"]:
        print("FAIL " + f)
    print("ORDER CHECK: %d lines over %d steps, %d failures" % (r["lines"], r["steps"], len(r["fails"])))
    return 1 if r["fails"] else 0


if __name__ == "__main__":
    sys.exit(main())

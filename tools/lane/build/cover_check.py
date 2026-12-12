#!/usr/bin/env python3
"""The coverage check (BUILD-METHOD 4.3, 4.5) over production/lane/build-plan/COVERAGE-1.csv.

  python tools/lane/build/cover_check.py [--coverage CSV] [--prompt MD] [--data DIR] [--audit JSON] [--repo DIR] [--json]
  python tools/lane/build/cover_check.py --selftest
It fails when: a line lacks a built-in step (one of the prompt's steps, or P0) or a proof (P0 lines excepted:
their proof is a planted fault or a method rule); a proof names a story or lab outside the stage (the prompt's
"Proves" lines); a line's only test is a rule-piece case; the steps' shares do not sum to 100; a part id the
chapters place in stage 1 ("Stage 1" in its entry), or a core verb of data/verbs.json, is in no line; a door in
the data is not on harness/whitelist.json and has no verifier's audit line accepting it (build/whitelist-audit.json:
[{"id", "accepted": true, "why"}]); a kind on harness/base-list.json is left to no step.
Exit 0 clean; 1 a failure (each printed); 3 nothing read. --repo replaces the folder this file sits in as the
repository root, so the trusted copy of this tool can check the copy the verifier holds; every other path argument
still overrides its default.
"""
import csv, glob, json, os, re, shutil, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
BP = os.path.join(REPO, "production", "lane", "build-plan")
COVERAGE = os.path.join(BP, "COVERAGE-1.csv")
PROMPT = os.path.join(BP, "STAGE-1-PROMPT.md")
DATA = os.path.join(REPO, "production", "lane", "blueprint", "data")
CHAPTERS = os.path.join(REPO, "production", "lane", "blueprint")
WHITELIST = os.path.join(REPO, "harness", "whitelist.json")
BASE_LIST = os.path.join(REPO, "harness", "base-list.json")
TESTS = {"oracle", "invariant", "visual rubric"}
STAGE1 = re.compile(r"(?:^|[.;:]\s*)(?:First stage: 1\b|Stage 1\b|Stages? 1\b)", re.M)
HEAD = re.compile(r"^(#{2,4}) ([A-Z0-9][\w.-]*\d[a-z]?)\b")


def prompt_facts(text):
    steps = {}
    for m in re.finditer(r"^### ([A-D]\d+[a-z]?) .+\n([\d.]+);", text, re.M):
        steps[m.group(1)] = float(m.group(2))
    proofs = set()
    for line in re.findall(r"^Proves: (.+)$", text, re.M):
        proofs |= set(re.findall(r"\b([SN]\d{2})\b", line))
        proofs |= set(re.findall(r"\b(lab-[a-z]+)\b", line))
        if re.search(r"S37 to S41", line):
            proofs.add("S37-S41")
        if "labs page" in line:
            proofs.add("labs-page")
    return steps, proofs


def stage1_parts(chapters):
    out = set()
    for p in sorted(glob.glob(os.path.join(chapters, "BLUEPRINT-0*.md")) + glob.glob(os.path.join(chapters, "BLUEPRINT-1[0-2]*.md"))):
        lines = open(p, encoding="utf-8").read().split("\n")
        cur, buf = None, []
        def flush():
            if cur and STAGE1.search("\n".join(buf)):
                out.add(cur)
        for l in lines:
            m = HEAD.match(l)
            if m or l.startswith("#"):
                flush()
                cur, buf = (m.group(2) if m and len(m.group(1)) == 3 else None), []
            else:
                buf.append(l)
        flush()
    return out


def check(coverage=COVERAGE, prompt=PROMPT, data=DATA, audit=None, chapters=CHAPTERS, whitelist=WHITELIST, base_list=BASE_LIST):
    fails = []
    if not os.path.exists(coverage):
        return None
    rows = list(csv.DictReader(open(coverage, encoding="utf-8")))
    steps, proofs = prompt_facts(open(prompt, encoding="utf-8").read())
    for r in rows:
        tag = "%s (%s)" % (r["id"], r["kind"])
        st = r.get("built_in_step", "").strip()
        if not st:
            fails.append("%s: no built-in step" % tag)
        elif st != "P0" and st not in steps:
            fails.append("%s: built in %s, which is no step of the prompt" % (tag, st))
        pr = r.get("proved_by", "").strip()
        if st != "P0":
            if not pr:
                fails.append("%s: no proof" % tag)
            elif pr not in proofs:
                fails.append("%s: proved by %s, a story or lab outside the stage" % (tag, pr))
        ck = r.get("check_kind", "").strip()
        if ck not in TESTS:
            fails.append("%s: its only test is %r, not an oracle, invariant or rubric (a rule-piece case alone never counts)" % (tag, ck or "none"))
    total = round(sum(steps.values()), 2)
    if abs(total - 100.0) > 0.05:
        fails.append("the steps' shares sum to %.1f, not 100" % total)
    named = set()
    for r in rows:
        named.add(r["id"])
        named |= set(re.split(r"[\s,]+", r.get("blueprint_parts", "")))
    for pid in sorted(stage1_parts(chapters)):
        if pid not in named:
            fails.append("part %s is placed in stage 1 by its chapter and is in no coverage line" % pid)
    vp = os.path.join(data, "verbs.json")
    if os.path.exists(vp):
        for v in json.load(open(vp, encoding="utf-8")).get("verbs", []):
            if v.get("core") and str(v.get("stage")) == "1" and "verb:" + v["id"] not in named:
                fails.append("core verb %s (stage 1) is in no coverage line" % v["id"])
    wl = json.load(open(whitelist, encoding="utf-8")) if os.path.exists(whitelist) else {"doors": []}
    wdoors = {d["id"] for d in wl.get("doors", [])}
    accepted = set()
    if audit and os.path.exists(audit):
        accepted = {a["id"] for a in json.load(open(audit, encoding="utf-8")) if a.get("accepted")}
    mp = os.path.join(data, "map.json")
    if os.path.exists(mp):
        for d in json.load(open(mp, encoding="utf-8")).get("doors", []):
            if d["id"] not in wdoors and d["id"] not in accepted:
                fails.append("door %s is in the data, not on the whitelist, and no audit line accepts it" % d["id"])
    if os.path.exists(base_list):
        bl = json.load(open(base_list, encoding="utf-8"))
        for k in bl.get("runtime", []) + bl.get("other", []):
            until = (k.get("until") or "").split(" ")[0]
            if until not in steps:
                fails.append("base-list kind left to no step: %s" % k.get("kind", "")[:100])
    return {"lines": len(rows), "steps": len(steps), "shares": total, "proofs": sorted(proofs), "fails": fails}


def selftest():
    results = []
    real = check(audit=None)
    print("the real coverage: %d lines, %d steps, shares %.1f, %d failures (findings, listed by a plain run)" % (real["lines"], real["steps"], real["shares"], len(real["fails"])))
    tmp = tempfile.mkdtemp(prefix="cover-")
    try:
        rows = list(csv.DictReader(open(COVERAGE, encoding="utf-8")))
        fields = list(rows[0].keys())
        # the clean control: the real coverage with a line for each part the real run finds uncovered
        missing = [re.match(r"part (\S+) is placed", f).group(1) for f in real["fails"] if f.startswith("part ")]
        for pid in missing:
            rows.append(dict({k: "" for k in fields}, id=pid, kind="blueprint part", built_in_step="A1", proved_by="S01", check_kind="oracle", check_id="control:" + pid))
        cp = os.path.join(tmp, "control.csv")
        with open(cp, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=fields)
            w.writeheader()
            w.writerows(rows)
        clean = check(coverage=cp)
        results.append(("clean control (the real coverage with its uncovered parts placed) passes", not clean["fails"], clean["fails"][:3]))
        def write_cov(mut):
            rs = [dict(r) for r in rows]
            mut(rs)
            p = os.path.join(tmp, "COVERAGE-1.csv")
            with open(p, "w", newline="", encoding="utf-8") as f:
                w = csv.DictWriter(f, fieldnames=fields)
                w.writeheader()
                w.writerows(rs)
            return p
        def idx(rs, kind="blueprint part"):
            return next(i for i, r in enumerate(rs) if r["kind"] == kind and r["built_in_step"] != "P0")
        DROP = sorted(p for p in stage1_parts(CHAPTERS) if any(r["id"] == p for r in rows))[0]
        def drop_part(rs):
            for r in rs:
                r["blueprint_parts"] = " ".join(x for x in re.split(r"[\s,]+", r["blueprint_parts"]) if x != DROP)
            rs[:] = [r for r in rs if r["id"] != DROP]
        plants = [
            ("a line with no built-in step", lambda rs: rs[idx(rs)].update(built_in_step=""), "no built-in step"),
            ("a line with no proof", lambda rs: rs[idx(rs)].update(proved_by=""), "no proof"),
            ("a proof outside the stage (S12)", lambda rs: rs[idx(rs)].update(proved_by="S12"), "outside the stage"),
            ("a line tested only by a rule-piece case", lambda rs: rs[idx(rs)].update(check_kind="rule piece case"), "rule-piece"),
            ("a stage 1 part (%s) dropped from every line" % DROP, drop_part, "part %s " % DROP),
            ("a core verb's line removed", lambda rs: rs.remove(next(r for r in rs if r["id"] == "verb:walk")), "core verb walk"),
        ]
        for name, mut, want in plants:
            r = check(coverage=write_cov(mut))
            hit = [f for f in r["fails"] if want in f]
            results.append(("planted: " + name, bool(hit), r["fails"][:2]))
        # shares: a prompt whose A1 share is changed
        ptext = open(PROMPT, encoding="utf-8").read()
        pp = os.path.join(tmp, "PROMPT.md")
        open(pp, "w", encoding="utf-8").write(ptext.replace("### A1 The start and the fixed step\n1.7;", "### A1 The start and the fixed step\n2.7;"))
        r = check(prompt=pp)
        results.append(("planted: the steps' shares sum to 101", any("sum to 101" in f for f in r["fails"]), r["fails"][:2]))
        # a door added to the data beside a story beat, not on the whitelist; then accepted by an audit line
        dd = os.path.join(tmp, "data")
        shutil.copytree(DATA, dd, ignore=shutil.ignore_patterns("tools", "wave2", "people", "lines", "jobs", "side-stories"))
        m = json.load(open(os.path.join(dd, "map.json")))
        m["doors"].append({"id": "d_planted_side", "plot": "qs_ada", "x": 118.0, "y": 30.0, "kind": "side"})
        json.dump(m, open(os.path.join(dd, "map.json"), "w"))
        r = check(data=dd)
        results.append(("planted: a door in the data, not on the whitelist", any("d_planted_side" in f for f in r["fails"]), r["fails"][:2]))
        ap = os.path.join(tmp, "audit.json")
        json.dump([{"id": "d_planted_side", "accepted": True, "why": "the side door the plot's drawing shows"}], open(ap, "w"))
        r = check(data=dd, audit=ap)
        results.append(("the same door accepted by a verifier's audit line passes", not any("d_planted_side" in f for f in r["fails"]), r["fails"][:2]))
        # a base-list kind with no step
        bl = json.load(open(BASE_LIST))
        bl["other"].append({"kind": "a planted failure nobody removes", "until": ""})
        bp = os.path.join(tmp, "base-list.json")
        json.dump(bl, open(bp, "w"))
        r = check(base_list=bp)
        results.append(("planted: a base-list kind left to no step", any("left to no step" in f for f in r["fails"]), r["fails"][:2]))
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
    # --repo: the repository root to read (the verifier's copy), instead of this file's own three levels up. The
    # trusted tools folder has no production/, so without it the cover check could never read a step's plan.
    repo = arg("--repo", REPO)
    bp = os.path.join(repo, "production", "lane", "build-plan")
    r = check(arg("--coverage", os.path.join(bp, "COVERAGE-1.csv")),
              arg("--prompt", os.path.join(bp, "STAGE-1-PROMPT.md")),
              arg("--data", os.path.join(repo, "production", "lane", "blueprint", "data")),
              arg("--audit", None),
              chapters=os.path.join(repo, "production", "lane", "blueprint"),
              whitelist=os.path.join(repo, "harness", "whitelist.json"),
              base_list=os.path.join(repo, "harness", "base-list.json"))
    if r is None:
        print("COVER CHECK: nothing read")
        return 3
    if "--json" in a:
        print(json.dumps(r, indent=1))
    else:
        for f in r["fails"]:
            print("FAIL " + f)
    print("COVER CHECK: %d lines, %d steps, shares %.1f, %d failures" % (r["lines"], r["steps"], r["shares"], len(r["fails"])))
    return 1 if r["fails"] else 0


if __name__ == "__main__":
    sys.exit(main())

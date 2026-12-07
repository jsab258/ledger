#!/usr/bin/env python3
"""A blueprint part for a build brief (BUILD-METHOD 4.2): its entry, the entries it cites one hop deep, and a
one-line index (id and title) of every part two hops away, so the builder knows when to read deeper.

  python tools/lane/build/part.py ID [ID ...] [--root DIR]    print each part
  python tools/lane/build/part.py --index [--root DIR]         every part id and title
  python tools/lane/build/part.py --selftest                   twenty random ids, and a planted chain
A part is a heading (##, ### or ####) whose first word is an id (7.13, 2.15.2, CS-36, FIT-G9, RT2-09, G04,
CLK-06 ...) in the blueprint's markdown (production/lane/blueprint, chapters first); its entry runs to the next
heading of the same or a higher level. A citation is any id in the entry's text that is itself a part.
Exit 1 when an id asked for is no part.
"""
import glob, os, random, re, shutil, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..", "production", "lane", "blueprint"))
ID_RX = r"(?:[A-Z][A-Z0-9]*-[A-Z]?\d+(?:\.\d+)*[a-z]?|[A-Z]{1,3}\d+(?:\.\d+)*[a-z]?|\d+\.\d+(?:\.\d+)*[a-z]?)"
HEAD = re.compile(r"^(#{2,4}) (" + ID_RX + r")\b[ :]*(.*)$")
CITE = re.compile(r"(?<![\w.-])(" + ID_RX + r")(?![\w-]|\.\d)")


def index(root=ROOT):
    files = sorted(glob.glob(os.path.join(root, "BLUEPRINT-*.md"))) + sorted(
        p for p in glob.glob(os.path.join(root, "**", "*.md"), recursive=True) if not os.path.basename(p).startswith("BLUEPRINT-"))
    parts = {}
    for p in files:
        lines = open(p, encoding="utf-8", errors="replace").read().split("\n")
        heads = [(i, HEAD.match(l)) for i, l in enumerate(lines)]
        allh = [(i, len(re.match(r"^(#+)", l).group(1))) for i, l in enumerate(lines) if re.match(r"^#+ ", l)]
        chapter = os.path.basename(p).startswith("BLUEPRINT-")
        idheads = {i for i, m in heads if m}
        for i, m in heads:
            if not m or m.group(2) in parts:
                continue
            if not chapter and re.match(r"^[SN]\d+$", m.group(2)):
                continue  # outside the chapters S and N numbers are sources and stories, not parts
            lvl = len(m.group(1))
            # an entry ends at the next heading of its level or higher, or at the next part's heading (a section's
            # entry is its own words, its parts are their own entries)
            end = next((j for j, l2 in allh if j > i and (l2 <= lvl or j in idheads)), len(lines))
            parts[m.group(2)] = {"id": m.group(2), "title": m.group(3).strip(), "file": os.path.relpath(p, root),
                                 "line": i + 1, "text": "\n".join(lines[i:end]).rstrip()}
    # the AAA studies' rules (FF-06, MS-01, SND-28 ...): a bold list item "- **ID title.** text"
    studies = os.path.join(root, "..", "..", "research", "lane", "aaa-studies")
    for sp in sorted(glob.glob(os.path.join(studies, "*.md"))):
        for n, line in enumerate(open(sp, encoding="utf-8", errors="replace"), 1):
            m = re.match(r"^- \*\*(" + ID_RX + r") ([^*]+?)\.?\*\*(.*)$", line.rstrip())
            if m and m.group(1) not in parts:
                parts[m.group(1)] = {"id": m.group(1), "title": m.group(2).strip(), "file": os.path.relpath(sp, root), "line": n,
                                     "text": "### %s %s\n%s" % (m.group(1), m.group(2).strip(), m.group(3).strip())}
    # the sound plan's items: a list line "- SND-28 Title (stage ...). text"
    sp = os.path.join(root, "SOUND-PLAN.md")
    if os.path.exists(sp):
        for n, line in enumerate(open(sp, encoding="utf-8", errors="replace"), 1):
            m = re.match(r"^- (SND-\d+) ([^(.]+)(.*)$", line.rstrip())
            if m and m.group(1) not in parts:
                parts[m.group(1)] = {"id": m.group(1), "title": m.group(2).strip(), "file": "SOUND-PLAN.md", "line": n,
                                     "text": "### %s %s\n%s" % (m.group(1), m.group(2).strip(), m.group(3).strip())}
    # ids the stage table holds that are no heading (laws, tech plan and inventory items): its row is the entry
    stages = os.path.join(root, "..", "build-plan", "STAGES.csv")
    if os.path.exists(stages):
        import csv
        for row in csv.DictReader(open(stages, encoding="utf-8")):
            pid = row.get("id", "")
            if pid and pid not in parts and re.fullmatch(ID_RX, pid):
                parts[pid] = {"id": pid, "title": row.get("why", "")[:80], "file": "build-plan/STAGES.csv (%s; source %s)" % (row.get("kind"), row.get("source")),
                              "line": 0, "text": "### %s (%s)\n%s\nSource: %s" % (pid, row.get("kind"), row.get("why", ""), row.get("source", ""))}
    return parts


def cites(entry, parts):
    out = []
    for c in CITE.findall(entry["text"].split("\n", 1)[1] if "\n" in entry["text"] else ""):
        if c in parts and c != entry["id"] and c not in out:
            out.append(c)
    return out


def brief(pid, parts):
    if pid not in parts:
        return None
    e = parts[pid]
    one = cites(e, parts)
    two = []
    for c in one:
        for d in cites(parts[c], parts):
            if d != pid and d not in one and d not in two:
                two.append(d)
    return {"entry": e, "one": one, "two": two}


def render(b, parts):
    e = b["entry"]
    out = ["%s  (%s, line %d)" % (e["text"], e["file"], e["line"]), ""]
    for c in b["one"]:
        p = parts[c]
        out += ["-- one hop: %s (%s, line %d)" % (c, p["file"], p["line"]), p["text"], ""]
    if b["two"]:
        out.append("-- two hops (read with part.py if needed):")
        out += ["   %s %s" % (d, parts[d]["title"]) for d in b["two"]]
    return "\n".join(out)


def selftest():
    results = []
    parts = index()
    ids = sorted(parts)
    rnd = random.Random(20261207)
    sample = rnd.sample(ids, 20)
    for pid in sample:
        b = brief(pid, parts)
        body = b["entry"]["text"]
        ok = (b is not None and body.startswith("#") and all(c in body for c in b["one"])
              and all(any(d in parts[c]["text"] for c in b["one"]) for d in b["two"])
              and pid not in b["one"] + b["two"] and not set(b["one"]) & set(b["two"]))
        results.append(("random id %s: entry %d chars, %d one hop, %d two hops" % (pid, len(body), len(b["one"]), len(b["two"])), ok))
    cov = os.path.join(ROOT, "..", "build-plan", "COVERAGE-1.csv")
    if os.path.exists(cov):
        import csv
        want = set()
        for row in csv.DictReader(open(cov, encoding="utf-8")):
            for x in (row.get("blueprint_parts") or "").split() + [row.get("id", "")]:
                if re.fullmatch(ID_RX, x) and not re.fullmatch(r"[SN]\d+|BLUEPRINT-\d+", x):
                    want.add(x)
        missing = sorted(x for x in want if x not in parts)
        results.append(("every part id COVERAGE-1.csv names resolves (%d ids; missing: %s)" % (len(want), ", ".join(missing[:8]) or "none"), not missing))
    # a planted chain: A cites B; B cites C; C cites D. A shows B whole, C as an index line, never D.
    tmp = tempfile.mkdtemp(prefix="part-")
    try:
        open(os.path.join(tmp, "BLUEPRINT-99-test.md"), "w").write(
            "# Test\n\n## 9.1 Group\n\n### 9.1.1 Alpha\n- Rules: reads 9.1.2.\n\n### 9.1.2 Beta\n- Cites 9.1.3 and keeps 9.1.1 in mind.\n\n"
            "### 9.1.3 Gamma\n- Rests on 9.1.4.\n\n### 9.1.4 Delta\n- The end.\n")
        tp = index(tmp)
        b = brief("9.1.1", tp)
        out = render(b, tp)
        results.append(("planted chain: one hop shown whole", b["one"] == ["9.1.2"] and "Cites 9.1.3" in out, ))
        results.append(("planted chain: two hops as one index line", b["two"] == ["9.1.3"] and "   9.1.3 Gamma" in out and "Rests on 9.1.4" not in out))
        results.append(("planted chain: three hops absent", "9.1.4" not in out))
        results.append(("planted chain: the part itself is never its own citation", "9.1.1" not in b["one"] + b["two"]))
        results.append(("an id that is no part is refused", brief("9.9.9", tp) is None))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    bad = 0
    for name, ok in results:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name)
    print("%d of %d hold (%d parts indexed)" % (len(results) - bad, len(results), len(parts)))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if "--selftest" in a:
        return selftest()
    root = a[a.index("--root") + 1] if "--root" in a else ROOT
    parts = index(root)
    if "--index" in a:
        for pid in sorted(parts):
            print("%s %s" % (pid, parts[pid]["title"]))
        return 0
    ids = [x for x in a if not x.startswith("--") and x != root]
    bad = 0
    for pid in ids:
        b = brief(pid, parts)
        if b is None:
            print("NO PART %s" % pid)
            bad = 1
            continue
        print(render(b, parts))
        print("=" * 60)
    return bad


if __name__ == "__main__":
    sys.exit(main())

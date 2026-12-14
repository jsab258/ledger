#!/usr/bin/env python3
"""Reuse first, as a check (his yes of 14 Dec 2026 22:29, after C5b's parked cars were made from scratch while the
driving study held a much better car).

  python3 tools/lane/build/reuse_check.py STEP [--root DIR]     one step: exit 0 if it may start, 1 if not
  python3 tools/lane/build/reuse_check.py --all [--root DIR]    every swept step, and every entry's paths exist
  python3 tools/lane/build/reuse_check.py --selftest

production/lane/build-plan/EARLIER-WORK.json lists what LEDGER already made (entries: id, where, serves, floor)
and which steps have been swept for it (swept: STEP -> the sweep's date and file, or "exempt: ..."). A step may start
only when:
  swept   it is in "swept" (a sweep looked for earlier work it would otherwise make again), and
  named   its block in production/lane/build-plan/STAGE-1-PROMPT.md names every entry serving it: one of the entry's
          paths or its id appears in the block, or the block says "Not reused: ID" with a reason.
--all also fails an entry whose repository path is missing (a stale list), and an entry serving a step the plan
does not have. Prints one line per failure, then "REUSE OK: ..." or "REUSE FAILED: ...".
"""
import json, os, re, sys

LIST = "production/lane/build-plan/EARLIER-WORK.json"
PROMPT = "production/lane/build-plan/STAGE-1-PROMPT.md"


def blocks(prompt_text):
    """STEP id -> its block text, from the '### ID name' headings of section 5."""
    out, cur, buf = {}, None, []
    for line in prompt_text.split("\n"):
        m = re.match(r"^### (\S+) ", line)
        if m or line.startswith("## "):
            if cur:
                out[cur] = "\n".join(buf)
            cur, buf = (m.group(1), [line]) if m else (None, [])
            continue
        if cur:
            buf.append(line)
    if cur:
        out[cur] = "\n".join(buf)
    return out


def named(entry, text):
    if entry["id"] in text:
        return True
    return any(w and w in text for w in entry.get("where", []))


def check_step(step, data, prompt_text):
    """(ok, [reasons])"""
    bl = blocks(prompt_text)
    if step not in bl:
        return False, ["%s: no block in the plan" % step]
    sw = data.get("swept", {})
    if step not in sw:
        return False, ["%s: not swept for earlier work; sweep it and add it to %s before it starts" % (step, LIST)]
    if str(sw[step]).startswith("exempt"):
        return True, []
    miss = [e["id"] for e in data.get("entries", []) if step in e.get("serves", []) and not named(e, bl[step])]
    if miss:
        return False, ["%s: its block names none of the paths of %s (name one, or write 'Not reused: ID, because ...')" % (step, ", ".join(miss))]
    return True, []


def exists(root, path):
    """On disk, or in the commit checked out (a sparse copy holds only part of the tree)."""
    if os.path.exists(os.path.join(root, path)):
        return True
    import subprocess
    r = subprocess.run(["git", "-C", root, "cat-file", "-e", "HEAD:" + path.rstrip("/")], capture_output=True)
    return r.returncode == 0


def check_all(data, prompt_text, root):
    bad = []
    bl = blocks(prompt_text)
    for step in data.get("swept", {}):
        ok, why = check_step(step, data, prompt_text)
        if not ok:
            bad += why
    for e in data.get("entries", []):
        for s in e.get("serves", []):
            if s not in bl:
                bad.append("%s serves %s, which the plan does not have" % (e["id"], s))
        for w in e.get("where", []) + e.get("floor", []):
            if not exists(root, w):
                bad.append("%s: %s is missing" % (e["id"], w))
    return not bad, bad


def load(root):
    with open(os.path.join(root, LIST)) as f:
        data = json.load(f)
    with open(os.path.join(root, PROMPT)) as f:
        prompt = f.read()
    return data, prompt


def selftest():
    n = [0, 0]

    def chk(name, cond):
        n[0 if cond else 1] += 1
        print(("ok   " if cond else "FAIL ") + name)
    P = ("## 5. The steps\n\n### X1 One\nReads: tools/a.py.\n\n### X2 Two\nReads: nothing.\n\n### X3 Three\nReads: none."
         " Not reused: E3, because the lab draws its own.\n\n### X4 Four\nReads: E4 by id.\n\n## 6. After\nX9 text\n")
    D = {"swept": {"X1": "2026-12-14 f", "X2": "2026-12-14 f", "X3": "2026-12-14 f", "X4": "2026-12-14 f", "X0": "exempt: before"},
         "entries": [{"id": "E1", "where": ["tools/a.py"], "serves": ["X1"]}, {"id": "E2", "where": ["tools/b.py"], "serves": ["X2"]},
                     {"id": "E3", "where": ["tools/c.py"], "serves": ["X3"]}, {"id": "E4", "where": ["tools/d.py"], "serves": ["X4"]}]}
    chk("a step naming its entry's path may start", check_step("X1", D, P)[0])
    chk("planted: a step not naming its entry is refused, and the entry is named in the reason", check_step("X2", D, P)[0] is False and "E2" in check_step("X2", D, P)[1][0])
    chk("a step saying 'Not reused: ID' may start", check_step("X3", D, P)[0])
    chk("a step naming the entry's id may start", check_step("X4", D, P)[0])
    D2 = dict(D, swept={k: v for k, v in D["swept"].items() if k != "X1"})
    chk("planted: a step not swept is refused", check_step("X1", D2, P)[0] is False and "not swept" in check_step("X1", D2, P)[1][0])
    chk("planted: a step with no block is refused", check_step("X7", D, P)[0] is False)
    chk("the block ends at the next section: text after '## 6.' is not X4's", "X9" not in blocks(P)["X4"])
    D3 = dict(D, swept={"X0": "exempt: before"}, entries=[])
    P0 = P + "\n### X0 Zero\nReads: none.\n"
    chk("an exempt step may start whatever it names", check_step("X0", D3, P0)[0])
    import tempfile
    d = tempfile.mkdtemp()
    os.makedirs(os.path.join(d, "tools"))
    for f in ("a.py", "b.py", "c.py"):
        open(os.path.join(d, "tools", f), "w").write("x")
    ok, why = check_all(D, P, d)
    chk("planted: --all names the step that does not name its entry", ok is False and any("X2" in w for w in why))
    chk("planted: --all names an entry whose path is missing", any("tools/d.py is missing" in w for w in why))
    D4 = dict(D, entries=D["entries"] + [{"id": "E9", "where": ["tools/a.py"], "serves": ["Q1"]}])
    chk("planted: --all names an entry serving a step the plan lacks", any("Q1" in w for w in check_all(D4, P, d)[1]))
    print("%d of %d" % (n[0], n[0] + n[1]))
    return n[1] == 0


def main(argv):
    root = "."
    if "--root" in argv:
        i = argv.index("--root")
        root = argv[i + 1]
        argv = argv[:i] + argv[i + 2:]
    if argv[:1] == ["--selftest"]:
        return 0 if selftest() else 1
    if not argv:
        print(__doc__)
        return 2
    data, prompt = load(root)
    if argv[0] == "--all":
        ok, why = check_all(data, prompt, root)
        for w in why:
            print(w)
        print(("REUSE OK: %d swept steps, %d entries" % (len(data.get("swept", {})), len(data.get("entries", [])))) if ok else "REUSE FAILED: %d" % len(why))
        return 0 if ok else 1
    ok, why = check_step(argv[0], data, prompt)
    for w in why:
        print(w)
    print("REUSE OK: %s" % argv[0] if ok else "REUSE FAILED: %s" % "; ".join(why))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

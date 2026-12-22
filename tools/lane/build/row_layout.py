#!/usr/bin/env python3
"""Data files laid out one row a line: the layout alone changes, never a value, a key or their order.

data/tune.json is 1,694 rows. One value a line it stood 121 bytes under the commit guard's 500 KB (512,000 bytes) on
22 Dec 2026; one row a line it has room for about 190 more. Every top-level key stands on its own line, each record of a
top-level list on one line, everything else with one-space indents.

  row_layout.py write FILE [FILE ...]        lay the file out one row a line; nothing to do when it is already so
  row_layout.py check FILE [FILE ...]        exit 0 when it is so
  row_layout.py merge BASE OURS THEIRS OUT   a branch that changed the file in the old layout: the three versions are laid
                                             out alike, then merged line by line (git merge-file), so only rows both sides
                                             changed clash. BASE, OURS and THEIRS are files, or REF:PATH in git
  row_layout.py selftest
Exit codes: 0 done; 1 refused or a clash (OUT then holds the marks); nothing is written when the content would differ.
"""
import json
import os
import subprocess
import sys
import tempfile


def exact(text):
    """The content to the letter: keys in order, repeated keys kept, numbers as they are written."""
    return json.loads(text, object_pairs_hook=lambda p: ("{}", p), parse_float=lambda s: ("n", s), parse_int=lambda s: ("n", s))


def rows(text):
    d = json.loads(text)
    if not isinstance(d, dict):
        raise ValueError("not an object at the top")
    one = lambda o: json.dumps(o, ensure_ascii=False)
    out = []
    for k, v in d.items():
        if isinstance(v, list) and v and all(isinstance(x, dict) for x in v):
            body = "[\n" + ",\n".join("  " + one(x) for x in v) + "\n ]"
        else:
            body = json.dumps(v, indent=1, ensure_ascii=False).replace("\n", "\n ")
        out.append(" %s: %s" % (one(k), body))
    new = "{\n" + ",\n".join(out) + "\n}\n"
    if exact(new) != exact(text):
        raise ValueError("the content would not be the same to the letter")
    return new


def read(src):
    if not os.path.exists(src) and ":" in src:
        r = subprocess.run(["git", "show", src], capture_output=True)
        if r.returncode:
            raise ValueError("git has no " + src)
        return r.stdout.decode("utf-8")
    with open(src, encoding="utf-8", newline="") as f:
        return f.read()


def save(path, text):
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(text)


def merge(base, ours, theirs, out):
    d = tempfile.mkdtemp()
    names = []
    for n, src in (("ours", ours), ("base", base), ("theirs", theirs)):
        names.append(os.path.join(d, n))
        save(names[-1], rows(read(src)))
    r = subprocess.run(["git", "merge-file", "-p", "-L", "ours", "-L", "base", "-L", "theirs"] + names, capture_output=True)
    text = r.stdout.decode("utf-8")
    if r.returncode == 0:
        text = rows(text)
    save(out, text)
    return r.returncode


def selftest():
    res = []
    chk = lambda name, ok: res.append((name, bool(ok)))
    old = {"file": "t.json", "clock": {"h": 120}, "words": ["a", "é"], "numbers": [{"key": "k%d" % i, "value": i / 4, "src": "s"} for i in range(9)]}
    text = json.dumps(old, indent=1, ensure_ascii=False) + "\n"
    new = rows(text)
    chk("one row a line: the content is the same and shorter", json.loads(new) == old and len(new) < len(text) and '\n  {"key": "k3", "value": 0.75, "src": "s"},\n' in new)
    chk("laid out twice it is the same file", rows(new) == new)
    def refused(t):
        try:
            rows(t)
        except ValueError:
            return True
    chk("planted: a number json would rewrite (1.50) is refused", refused(text.replace("0.75", "0.750")))
    chk("planted: a key written twice is refused", refused(text.replace('"file"', '"file": 1, "file"')))
    d = tempfile.mkdtemp(); p = lambda n: os.path.join(d, n)
    mine, his = json.loads(text), json.loads(text)
    mine["numbers"].insert(3, {"key": "new", "value": 1, "src": "s"}); his["numbers"][7]["value"] = 99
    save(p("b"), text); save(p("o"), rows(json.dumps(mine, ensure_ascii=False))); save(p("t"), json.dumps(his, indent=1, ensure_ascii=False) + "\n")
    rc = merge(p("b"), p("o"), p("t"), p("m"))
    want = json.loads(json.dumps(mine)); want["numbers"][8]["value"] = 99
    chk("a branch in the old layout merges clean, both sides' rows kept", rc == 0 and json.loads(read(p("m"))) == want)
    mine["numbers"][8]["value"] = 5; save(p("o"), rows(json.dumps(mine)))
    chk("planted: one row changed on both sides is a clash", merge(p("b"), p("o"), p("t"), p("m")) != 0 and "<<<<<<<" in read(p("m")))
    for name, ok in res:
        print(("ok   " if ok else "FAIL ") + name)
    print("%d of %d hold" % (sum(r[1] for r in res), len(res)))
    return 0 if all(r[1] for r in res) else 1


def main(a):
    if a[:1] == ["selftest"]:
        return selftest()
    if a[:1] == ["merge"] and len(a) == 5:
        rc = merge(*a[1:])
        print("ROW LAYOUT: merged clean into " + a[4] if rc == 0 else "ROW LAYOUT: %d rows changed on both sides, marked in %s" % (rc, a[4]))
        return 1 if rc else 0
    if a[:1] in (["write"], ["check"]) and len(a) > 1:
        bad = 0
        for p in a[1:]:
            try:
                old = read(p)
                new = rows(old)
            except ValueError as e:
                print("ROW LAYOUT REFUSED %s: %s" % (p, e)); bad = 1
                continue
            if old == new:
                print("ROW LAYOUT: %s is one row a line, %d bytes" % (p, len(new.encode("utf-8"))))
            elif a[0] == "check":
                print("ROW LAYOUT: %s is not one row a line" % p); bad = 1
            else:
                save(p, new)
                print("ROW LAYOUT: %s %d to %d bytes, content the same" % (p, len(old.encode("utf-8")), len(new.encode("utf-8"))))
        return bad
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

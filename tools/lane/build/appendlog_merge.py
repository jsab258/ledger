#!/usr/bin/env python3
"""Merge driver for the build's append-only logs (build/DECISIONS.md, build/PROGRESS.md), named appendlog in
.gitattributes. Git calls it as: appendlog_merge.py %O %A %B (base, ours, theirs) and keeps what it writes to %A.

The briefs merge origin/stage-1-build INTO a step branch, so theirs (%B) is stage-1-build. The result is theirs whole,
then the lines ours added that theirs does not already hold, in ours' order. stage-1-build's file is therefore always a
prefix of the result, which is what the read-only guard checks from the merge base. A union merge put ours first and
broke that (10 Dec, C5 slice 2). Never a conflict: two appends both survive.

  appendlog_merge.py BASE OURS THEIRS
  appendlog_merge.py selftest
"""
import os
import sys
import tempfile


def merge(base, ours, theirs):
    held = set(theirs) | set(base)
    return theirs + [l for l in ours if l not in held]


def lines(p):
    with open(p, encoding="utf-8", newline="") as f:
        t = f.read()
    return [l if l.endswith("\n") else l + "\n" for l in t.splitlines(keepends=True)]


def main(o, a, b):
    out = merge(lines(o), lines(a), lines(b))
    if out and not out[-1].endswith("\n"):
        out[-1] += "\n"
    with open(a, "w", encoding="utf-8", newline="") as f:
        f.writelines(out)
    return 0


def selftest():
    ok = bad = 0
    def chk(got, want, name):
        nonlocal ok, bad
        if got == want: ok += 1; print("ok  ", name)
        else: bad += 1; print("FAIL", name, got)
    B = ["a\n", "b\n"]
    chk(merge(B, B + ["w1\n", "w2\n"], B + ["s1\n"]), B + ["s1\n", "w1\n", "w2\n"], "both appended: theirs first, then ours' new lines")
    chk(merge(B, B, B + ["s1\n"]), B + ["s1\n"], "only theirs appended")
    chk(merge(B, B + ["w1\n"], B), B + ["w1\n"], "only ours appended")
    chk(merge(B, B + ["s1\n"], B + ["s1\n"]), B + ["s1\n"], "the same line on both sides kept once")
    st = merge(B, B + ["w1\n"], B + ["s1\n", "s2\n"])
    chk(st[:4], B + ["s1\n", "s2\n"], "theirs (stage-1-build) is a prefix of the result")
    d = tempfile.mkdtemp()
    for n, c in (("o", "a\n"), ("a", "a\nw\n"), ("b", "a\ns")):
        open(os.path.join(d, n), "w").write(c)
    main(os.path.join(d, "o"), os.path.join(d, "a"), os.path.join(d, "b"))
    chk(open(os.path.join(d, "a")).read(), "a\ns\nw\n", "files: the last line of theirs gets its newline")
    print("%d of %d" % (ok, ok + bad))
    return 1 if bad else 0


if __name__ == "__main__":
    if sys.argv[1:] == ["selftest"]:
        sys.exit(selftest())
    sys.exit(main(*sys.argv[1:4]))

#!/usr/bin/env python3
"""THE FILES EVERY SESSION READS STAY SHORT ENOUGH TO BE READ, NOT SKIMMED.

Jafar, 3 October: DECISIONS.md reached 23,600 words in ten days, CLAUDE.md
4,000 against a cap of 600, NOW.md 2,300 against five lines; at that length the
sessions skimmed them and could not tell which ruling was current. So the caps
are checked by the build, not by good intentions: this fails when a file is
over its cap, and when a file it must measure is missing (nothing measured
must never read as clean).

Words are counted as `wc -w` counts them: runs of non-space characters.

  python tools/doc-caps.py             # the real files; exit 1 naming each one over
  python tools/doc-caps.py --staged    # only the capped files a commit carries (the pre-commit hook)
  python tools/doc-caps.py --selftest  # the check itself, both ways

APPLIED 3 October by the builder from production/drafts/rulings-2026-10-03 (CHECK.md), with
two changes so it never stops another session's work: the commit hook checks only the capped
files that commit carries (in a worktree whose branch is behind, the other files are not that
commit's business), and the town's and clothing's status files are reported, not failed, until
each session has trimmed its own and taken it out of NOT_YET.
"""
import os
import re
import sys
import tempfile

# THE CAPS. A new session's own status file is added here, with its cap, in the
# same commit that creates it.
CAPS = [
    ("CLAUDE.md", 1625),    # 2 Nov: +30, his ruling of one permanent Needs you page in place of the daily pages; 1 Nov: +7, his ruling that asks go in their own NEEDS YOU message; +193, his order of 2 November ordered section 2's week rules into this file (and rule 12, the API credit); 29 Oct: +16, his ruling on deleting what Claude made itself (RULINGS.md); 13 Oct: +100, his ruling C adds the RECIPE.md rule (92 words) and he ordered it into this file; 21 Oct: +170, his research-method and editor-tools rules (169 words), written as he gave them; 28 Oct: +109, his standing rules A1 to A3 (reference first, game extracts, the page link), ordered into this file
    ("RULINGS-ENFORCED.md", 1390),  # 7 Dec 21:5x: +100 for advisor 434 (his build-order line), the outside-only study line moved here word for word; 7 Dec: +115, his order of 7 Dec (n07-1) moved the computer-use line here, word for word, to make room for his December decisions; 30 Nov 15:25: +25 for advisor 411 (allowance is the whole account's), set by the session as before; 30 Nov: +250, his order of 30 Nov (n30-1, its cheaper way) moved six check-enforced lines here for the week rulings; 24 Nov (advisor 367, his pick A): rulings a check tool enforces, moved word for word; 765 words at the move, cap set by the session with room for a few more
    ("RULINGS.md", 4900),   # 8 Nov: his yes (rulings-room-efficiency-2026-11-07) raises it to 4,900 for his efficiency line, the 1 Nov line folded into it; 3 Nov: his ruling: the advisor's cleaned file (4,356 words) replaces it and the cap falls to 4,800; a ruling done, repeated or replaced leaves the file the same day (DECISIONS.md and git keep it); never raised without his yes (the history of raises is in git)
    ("NOW.md", 200),
    ("FINDINGS.md", 2000),  # 4 Nov: his ruling B, its twenty faults under a word cap (about 90 words a fault); the full text of that day in production/archive/FINDINGS-full-2026-11-04.md
    ("TOWN.md", 300),
    ("CLOTHES.md", 300),
    # Adopted 5 October from the outside audit's drafts (production/audits/2026-10-04-*).
    ("CHARTER.md", 400),
    ("PLAN.md", 1200),
    ("CATALOGUE.md", 1500),
    # 8 Nov (n02-9-record-caps, the token audit: records and reports 8% of spend, twice the session's own
    # research; his efficiency ruling: records under about 15%): the handover is read at every hourly start.
    ("production/handover/HANDOVER.md", 1800),
    # 9 Nov (RULINGS 9 Nov, records): RECIPE.md is the condensed recipe, read before any first try;
    # the notebook (NOTEBOOK.md, the old RECIPE.md) and DECISIONS.md had no cap and have none;
    # FOR-JAFAR.md is stopped and was never capped here.
    # 30 Nov: 12,500, his order of 30 Nov (n30-1, advisor 403) replaced it with the design-phase distillation (12,278 words: method, genre pack)
    ("RECIPE.md", 12500),
]
# Entries, not words: lines starting "- " (8 Nov: FINDINGS.md held 24 faults under its word cap; CLAUDE.md says
# at most twenty).
ENTRY_CAPS = [("FINDINGS.md", 20)]


def entries(text):
    return sum(1 for line in text.splitlines() if line.startswith("- "))
# Measured and printed, not failed, until the session that owns the file has trimmed it under its
# cap and removed it from here (handed over 3 October).
NOT_YET = set()  # 5 October: TOWN.md and CLOTHES.md trimmed to bounded-task briefs; nothing exempt.


def words(text):
    return len(text.split())


def sections(text):
    """The largest '## ' sections, so a refusal says where to cut."""
    parts, name, buf = [], "(before the first heading)", []
    for line in text.splitlines():
        if re.match(r"^#{1,3} ", line):
            parts.append((words("\n".join(buf)), name))
            name, buf = line.strip("# ").strip(), []
        else:
            buf.append(line)
    parts.append((words("\n".join(buf)), name))
    return sorted(parts, reverse=True)[:3]


def check(root, caps=CAPS, out=sys.stdout, not_yet=frozenset(), entry_caps=()):
    over = 0
    for rel, cap in caps:
        path = os.path.join(root, rel)
        if not os.path.isfile(path):
            print("doc-caps file=%s words=- cap=%d outcome=MISSING" % (rel, cap), file=out)
            over += 1
            continue
        text = open(path, encoding="utf-8").read()
        n = words(text)
        ok = n <= cap
        if not ok and rel in not_yet:
            print("doc-caps file=%s words=%d cap=%d outcome=OVER-NOT-YET (its session trims it)" % (rel, n, cap), file=out)
            continue
        print("doc-caps file=%s words=%d cap=%d outcome=%s" % (rel, n, cap, "PASS" if ok else "FAIL"), file=out)
        if not ok:
            over += 1
            print("  largest sections: " + "; ".join("%s (%d)" % (s, w) for w, s in sections(text)), file=out)
    for rel, cap in entry_caps:
        path = os.path.join(root, rel)
        if not os.path.isfile(path):
            continue  # a missing file is already failed above when it has a word cap
        n = entries(open(path, encoding="utf-8").read())
        print("doc-caps file=%s entries=%d cap=%d outcome=%s" % (rel, n, cap, "PASS" if n <= cap else "FAIL"), file=out)
        over += 0 if n <= cap else 1
    print("doc-caps: %d of %d over cap or missing" % (over, len(caps) + len(entry_caps)), file=out)
    return over


def selftest():
    import io
    fails = 0

    def case(name, files, want_over):
        nonlocal fails
        with tempfile.TemporaryDirectory() as d:
            for rel, text in files.items():
                open(os.path.join(d, rel), "w", encoding="utf-8").write(text)
            buf = io.StringIO()
            got = check(d, [("A.md", 5), ("B.md", 3)], out=buf)
            ok = got == want_over
            fails += 0 if ok else 1
            print("  %s %s: over=%d, wanted %d" % ("ok  " if ok else "FAIL", name, got, want_over))

    print("doc-caps selftest")
    case("ACCEPT both at or under their caps", {"A.md": "one two three four five", "B.md": "a b"}, 0)
    case("ACCEPT markdown and line breaks count as wc -w does", {"A.md": "# H\n\n- x y\n", "B.md": "a\nb\nc"}, 0)
    case("REFUSE one word over the cap", {"A.md": "1 2 3 4 5 6", "B.md": "a"}, 1)
    case("REFUSE a missing file, never read as clean", {"A.md": "1"}, 1)
    case("REFUSE both over", {"A.md": "1 2 3 4 5 6", "B.md": "a b c d"}, 2)
    with tempfile.TemporaryDirectory() as d:
        open(os.path.join(d, "A.md"), "w", encoding="utf-8").write("1 2 3 4 5 6")
        open(os.path.join(d, "B.md"), "w", encoding="utf-8").write("a")
        got = check(d, [("A.md", 5), ("B.md", 3)], out=io.StringIO(), not_yet={"A.md"})
        ok = got == 0
        fails += 0 if ok else 1
        print("  %s ACCEPT a file over its cap whose session has not trimmed it yet: over=%d" % ("ok  " if ok else "FAIL", got))
    with tempfile.TemporaryDirectory() as d:
        open(os.path.join(d, "F.md"), "w", encoding="utf-8").write("# t\n\n- a\n- b\n- c\n  - not an entry\n")
        got = check(d, [], out=io.StringIO(), entry_caps=[("F.md", 2)])
        ok = got == 1
        fails += 0 if ok else 1
        print("  %s REFUSE three entries over a cap of two (indented lines are not entries): over=%d" % ("ok  " if ok else "FAIL", got))
        got = check(d, [], out=io.StringIO(), entry_caps=[("F.md", 3)])
        ok = got == 0
        fails += 0 if ok else 1
        print("  %s ACCEPT three entries at a cap of three: over=%d" % ("ok  " if ok else "FAIL", got))
    print("doc-caps selftest: %s" % ("passed" if fails == 0 else "FAILED (%d)" % fails))
    return 1 if fails else 0


def staged():
    """Only the capped files the commit being made carries, as staged."""
    import subprocess
    names = subprocess.run(["git", "diff", "--cached", "--name-only", "--diff-filter=ACMR"],
                           capture_output=True, text=True).stdout.split()
    caps = [(rel, cap) for rel, cap in CAPS if rel in names]
    over = 0
    for rel, cap in caps:
        n = words(subprocess.run(["git", "show", ":" + rel], capture_output=True, text=True, encoding="utf-8").stdout)
        if n > cap:
            over += 1
            print("doc-caps: this commit is refused: %s is %d words, over its cap of %d (CLAUDE.md, Records). Cut it; never --no-verify." % (rel, n, cap))
    for rel, cap in ENTRY_CAPS:
        if rel in names:
            n = entries(subprocess.run(["git", "show", ":" + rel], capture_output=True, text=True, encoding="utf-8").stdout)
            if n > cap:
                over += 1
                print("doc-caps: this commit is refused: %s holds %d entries, over its cap of %d. Merge or close some; never --no-verify." % (rel, n, cap))
    return over


if __name__ == "__main__":
    if "--selftest" in sys.argv[1:]:
        sys.exit(selftest())
    if "--staged" in sys.argv[1:]:
        sys.exit(1 if staged() else 0)
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    sys.exit(1 if check(root, not_yet=NOT_YET, entry_caps=ENTRY_CAPS) else 0)

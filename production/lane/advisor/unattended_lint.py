#!/usr/bin/env python3
"""Unattended-run lint (advisor, 16 Dec 2026; guard G5 of production/lane/advisor/postmortems/2026-12-16-LOST-NIGHT.md).

An unattended run (the build heartbeat's sessions, the Flash lane, the job runner) must make no call that can wait for
an approval nobody can give: no read of a page outside his organisation, no web fetch of an address it did not get
from its own search, no firing or changing of scheduled tasks. On the night of 15 to 16 Dec 2026 one such read stopped
every build session and every lane round from 23:44 to 06:40. This lint reads the instructions those runs follow and
fails on any sentence that asks for such a call (a call forbidden by "never", "no" or "not" just before it passes; any page outside his own named at all is a finding).

  python3 unattended_lint.py --repo DIR [--build-ref origin/stage-1-build] [--lane-ref origin/lane-2026-11]
  python3 unattended_lint.py --selftest
Exit 0 clean, 1 findings (each printed), 2 usage."""
import re, subprocess, sys

OWN_PAGES = {"1VZHkCBAHdw8HBdNHrByL8": "readings and rows", "EEcWMTp5E9VqKrQsC8KBdk": "Meridian tracker",
             "XYNhFAFNxTtNQN9yYjYh3A": "the prototype's page (ready-made start art)"}
CALLS = [r"\bWebFetch\b", r"\bfire_trigger\b", r"\bsend_later\b", r"\bupdate_trigger\b", r"\bcreate_trigger\b",
         r"\bdelete_trigger\b", r"\bfetch(es|ed)? (it|them|the page|a page) from the web\b"]
FORBIDS = re.compile(r"\b(never|no|not|nor|don't|do not|must not)\b", re.I)


def sentences(text):
    for para in re.split(r"\n\s*\n", text):
        for s in re.split(r"(?<=[.;:])\s+(?=[A-Z0-9\"(])", para.replace("\n", " ")):
            if s.strip():
                yield s.strip()


def lint_text(name, text):
    out = []
    for s in sentences(text):
        # any page outside his own named in an unattended run's instructions is a finding, whatever the sentence says
        for m in re.finditer(r"claude\.ai/artifact/([A-Za-z0-9]+)", s):
            if m.group(1) not in OWN_PAGES:
                out.append("%s: names a page outside his own (%s): %s" % (name, m.group(1), s[:220]))
        # a call that can wait for approval passes only when a forbidding word stands just before it
        for pat in CALLS:
            for m in re.finditer(pat, s):
                if not FORBIDS.search(s[max(0, m.start() - 40):m.start()]):
                    out.append("%s: a call that can wait for approval (%s): %s" % (name, m.group(0), s[:220]))
    return out


def git_text(repo, ref, path):
    r = subprocess.run(["git", "-C", repo, "show", "%s:%s" % (ref, path)], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None


def git_ls(repo, ref, path):
    r = subprocess.run(["git", "-C", repo, "ls-tree", "--name-only", "%s:%s" % (ref, path)], capture_output=True, text=True)
    return [x for x in r.stdout.split() if x] if r.returncode == 0 else []


def run(repo, build_ref, lane_ref):
    files = [(build_ref, "build/briefs/" + f) for f in git_ls(repo, build_ref, "build/briefs") if f.endswith(".md")]
    files += [(lane_ref, "production/lane/flash-lane/LANE.md")]
    files += [(lane_ref, "production/lane/flash-lane/jobs/" + f) for f in git_ls(repo, lane_ref, "production/lane/flash-lane/jobs")
              if re.match(r"S[A-Z0-9]+-.*\.md$", f)]
    found = []
    for ref, path in files:
        text = git_text(repo, ref, path)
        if text is None:
            found.append("%s:%s: missing" % (ref, path))
            continue
        found += lint_text("%s:%s" % (ref.split("/")[-1], path), text)
    return files, found


def selftest():
    cases = [
        ("an outside page read is caught", "Save the source: the Artifact tool, action read, url https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA.", 1),
        ("an outside page in a sentence with 'never' elsewhere is still caught", "Read https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA (never the summary).", 1),
        ("his own pages pass", "Rows on https://claude.ai/artifact/1VZHkCBAHdw8HBdNHrByL8 and art from https://claude.ai/artifact/XYNhFAFNxTtNQN9yYjYh3A.", 0),
        ("a web fetch is caught", "Then use WebFetch on the page it names.", 1),
        ("'no web fetches' passes", "No WebFetch; no web fetches.", 0),
        ("firing a scheduled task is caught", "When it ends, call fire_trigger for the heartbeat.", 1),
    ]
    bad = 0
    for name, text, want in cases:
        got = len(lint_text("t", text))
        ok = got == want
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else " (%d findings, wanted %d)" % (got, want)))
    print("%d of %d hold" % (len(cases) - bad, len(cases)))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if "--selftest" in a:
        return selftest()
    arg = lambda n, d=None: a[a.index(n) + 1] if n in a else d
    if not arg("--repo"):
        print(__doc__)
        return 2
    files, found = run(arg("--repo"), arg("--build-ref", "origin/stage-1-build"), arg("--lane-ref", "origin/lane-2026-11"))
    for f in found:
        print("FINDING " + f)
    print("%d files read, %d findings" % (len(files), len(found)))
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())

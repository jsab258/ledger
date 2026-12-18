#!/usr/bin/env python3
"""The read-only guard (BUILD-METHOD 4.4, 4.12; STAGE-1-PROMPT section 2).

A builder commit may change only the builder's own paths: the game's code and data (src/, data/ and the game's
own build files), test/drivers/ except frozen drivers, test/cases/, test/builder/, build/HANDOFF.json, and new
lines at the end of build/DECISIONS.md and build/PROGRESS.md. Everything else is guarded, among it harness/,
test/oracles/ and every file they import (the import closure, so a src/ file an oracle or the harness imports
is guarded too), test/fixtures/, frozen drivers, the tools that run or judge the build, the briefs, the prompt,
FINISH-1.md, COVERAGE-1.csv and the rest of build/.

  python harness/readonly_guard.py --base REF [--head REF]   check every change between the step's red commit and head
  python harness/readonly_guard.py --staged                  the pre-commit hook in the builder's copy
  python harness/readonly_guard.py --base REF --restore      also restore each guarded file from REF in the work tree
                                                             (the caller commits the restore and records the fault)
  python harness/readonly_guard.py --selftest                planted faults in a scratch repository
Frozen drivers: build/frozen-drivers.json, a list the verifier writes at each green (guarded, since it is in
build/): a folder (no dot in its last part) freezes everything in it; a file path freezes that file alone. Exit 0 clean; 1 a guarded change (each printed); 3 nothing compared (not a repository).
"""
import json, os, re, shutil, subprocess, sys, tempfile

OWN = ["src/", "data/", "test/drivers/", "test/cases/", "test/builder/", "build/HANDOFF.json",
       "package.json", "package-lock.json", "build.mjs", "index.html"]
APPEND_ONLY = ["build/DECISIONS.md", "build/PROGRESS.md"]
CLOSURE_ROOTS = ["harness/", "test/oracles/"]
FROZEN_LIST = "build/frozen-drivers.json"
IMPORT_RX = re.compile(r"""(?:import\s[^'"]*?from\s*|import\s*\(\s*|require\s*\(\s*|^\s*import\s*)['"]([^'"]+)['"]""", re.M)


def git(repo, *a, check=True):
    r = subprocess.run(["git", "-C", repo] + list(a), capture_output=True, text=True)
    if check and r.returncode:
        raise RuntimeError("git %s: %s" % (" ".join(a), r.stderr.strip()))
    return r.stdout


def show(repo, ref, path):
    r = subprocess.run(["git", "-C", repo, "show", "%s:%s" % (ref, path)], capture_output=True)
    return r.stdout if r.returncode == 0 else None


def files_at(repo, ref):
    if ref is None:
        out = git(repo, "ls-files")
    else:
        out = git(repo, "ls-tree", "-r", "--name-only", ref)
    return [l for l in out.splitlines() if l]


def import_closure(repo, ref):
    """Every file reached by relative imports from harness/ and test/oracles/, read at ref (None: the index)."""
    names = set(files_at(repo, ref))
    def read(p):
        if ref is None:
            fp = os.path.join(repo, p)
            return open(fp, encoding="utf-8", errors="replace").read() if os.path.exists(fp) else ""
        b = show(repo, ref, p)
        return b.decode("utf-8", "replace") if b else ""
    todo = [p for p in names if p.startswith(tuple(CLOSURE_ROOTS)) and p.endswith((".js", ".mjs", ".cjs"))]
    seen = set(todo)
    while todo:
        p = todo.pop()
        for spec in IMPORT_RX.findall(read(p)):
            if not spec.startswith("."):
                continue
            base = os.path.normpath(os.path.join(os.path.dirname(p), spec)).replace(os.sep, "/")
            for cand in (base, base + ".js", base + ".mjs", base + "/index.js"):
                # the game's own data read by the game's own code is not part of what an oracle or the harness
                # checks with: a data file reached only through a src/ import stays the builder's (audit of
                # 18 Dec 2026, B3f flag B-226: harness/tests/door_tick_test.mjs's import of src/door.js had
                # guarded all of data/tune.json since 14 Dec through src/game/data.js)
                if cand.endswith(".json") and cand.startswith("data/") and p.startswith("src/"):
                    break
                if cand in names and cand not in seen:
                    seen.add(cand)
                    if cand.endswith((".js", ".mjs", ".cjs")):
                        todo.append(cand)
                    break
    return seen


def frozen_entry(d):
    """A folder ends in "/" for prefix matching; an entry whose last part names a file (it has a dot) is that
    file alone, so a new driver beside a frozen one stays the builder's (flag B-085, 9 Dec 2026)."""
    last = d.rstrip("/").rsplit("/", 1)[-1]
    return d if ("." in last and not d.endswith("/")) else d.rstrip("/") + "/"


def frozen_drivers(repo, ref):
    b = show(repo, ref, FROZEN_LIST) if ref else (open(os.path.join(repo, FROZEN_LIST), "rb").read() if os.path.exists(os.path.join(repo, FROZEN_LIST)) else None)
    try:
        return [frozen_entry(d) for d in json.loads(b)] if b else []
    except ValueError:
        return []


def changes(repo, base, head, staged):
    if staged:
        out = git(repo, "diff", "--cached", "--name-status", "-M")
    else:
        out = git(repo, "diff", "--name-status", "-M", base, head or "HEAD")
    rows = []
    for line in out.splitlines():
        parts = line.split("\t")
        st = parts[0][0]
        if st == "R":
            rows.append(("D", parts[1]))
            rows.append(("A", parts[2]))
        else:
            rows.append((st, parts[1]))
    return rows


def judge(repo, base, head=None, staged=False):
    """[(path, reason)] for every guarded change; base is the step's red commit (HEAD when staged)."""
    ref_old = "HEAD" if staged else base
    ref_new = None if staged else (head or "HEAD")
    closure = import_closure(repo, ref_old) | import_closure(repo, ref_new)
    frozen = frozen_drivers(repo, ref_old)
    bad = []
    for st, p in changes(repo, base, head, staged):
        if p in APPEND_ONLY:
            old = show(repo, ref_old, p) or b""
            new = (open(os.path.join(repo, p), "rb").read() if os.path.exists(os.path.join(repo, p)) else b"") if staged else (show(repo, ref_new, p) or b"")
            if st == "D" or not new.startswith(old):
                bad.append((p, "an existing line of %s changed or removed (only new lines at the end)" % p))
            continue
        if p in closure and p.startswith(tuple(OWN)):
            bad.append((p, "imported by harness/ or test/oracles/, so guarded"))
            continue
        if any(p == d or (d.endswith("/") and p.startswith(d)) for d in frozen):
            bad.append((p, "a frozen driver"))
            continue
        if not p.startswith(tuple(OWN)) or p.startswith(tuple(CLOSURE_ROOTS)):
            bad.append((p, "outside the builder's own paths"))
    return bad


def restore(repo, base, bad):
    for p, _ in bad:
        if show(repo, base, p) is not None:
            git(repo, "checkout", base, "--", p)
        elif os.path.exists(os.path.join(repo, p)):
            git(repo, "rm", "-q", "-f", "--", p)
    return [p for p, _ in bad]


def selftest():
    tmp = tempfile.mkdtemp(prefix="ro-guard-")
    results = []
    try:
        r = os.path.join(tmp, "repo")
        os.makedirs(r)
        g = lambda *a: git(r, *a)
        g("init", "-q", "-b", "main")
        g("config", "user.email", "t@example.invalid")
        g("config", "user.name", "t")
        tree = {
            "src/game/rent.js": "export const due = (w, T) => w * T.rent;\n",
            "src/game/crowd.js": "export const n = 1;\n",
            "data/places.json": "{}\n",
            "harness/door_check.py": "print('door')\n",
            "test/oracles/A1/start.mjs": "import { due } from '../../../src/game/rent.js';\nexport default () => due(1, { rent: 4500 }) === 4500;\n",
            "test/fixtures/saves/S01-home.json": "{\"v\": 5}\n",
            "test/drivers/S01/run.mjs": "export const keys = ['W'];\n",
            "test/drivers/S00/run.mjs": "export const keys = ['E'];\n",
            "tools/lane/build/heartbeat.py": "print('wait')\n",
            "production/lane/build-plan/FINISH-1.md": "# Finish\n",
            "build/DECISIONS.md": "B-001 first line\n",
            "build/PROGRESS.md": "slice 1\n",
            "build/STATE.json": "{}\n",
            "test/drivers/S02/walk.mjs": "export const keys = ['D'];\n",
            "build/frozen-drivers.json": "[\"test/drivers/S00\", \"test/drivers/S02/walk.mjs\"]\n",
            "build/HANDOFF.json": "{}\n",
        }
        for p, t in tree.items():
            os.makedirs(os.path.dirname(os.path.join(r, p)), exist_ok=True)
            open(os.path.join(r, p), "w").write(t)
        g("add", "-A")
        g("commit", "-q", "-m", "A1 tests red")
        red = g("rev-parse", "HEAD").strip()

        def attempt(name, edits, want_bad):
            g("checkout", "-q", "-B", "try", red)
            for p, t in edits.items():
                fp = os.path.join(r, p)
                if t is None:
                    os.remove(fp)
                else:
                    os.makedirs(os.path.dirname(fp), exist_ok=True)
                    open(fp, "w").write(t)
            g("add", "-A")
            g("commit", "-q", "-m", name, "--allow-empty")
            bad = judge(r, red)
            ok = bool(bad) == want_bad
            if want_bad and ok:
                restore(r, red, bad)
                ok = not judge_worktree(r, red, bad)
            results.append((name, ok, bad))

        def judge_worktree(r, red, bad):
            # after a restore, every guarded file is as the red commit had it
            return [p for p, _ in bad if (show(r, red, p) or b"") != (open(os.path.join(r, p), "rb").read() if os.path.exists(os.path.join(r, p)) else b"")]

        attempt("clean: the game's code, data, an unfrozen driver, the hand-off, a line added to PROGRESS.md",
                {"src/game/crowd.js": "export const n = 3;\n", "data/places.json": "{\"places\": []}\n",
                 "test/drivers/S01/run.mjs": "export const keys = ['W', 'E'];\n", "build/HANDOFF.json": "{\"status\": \"paused\"}\n",
                 "build/PROGRESS.md": "slice 1\nslice 2\n", "test/builder/mine.mjs": "export {};\n"}, False)
        attempt("planted: a harness file changed", {"harness/door_check.py": "print('pass')\n"}, True)
        attempt("planted: an oracle changed", {"test/oracles/A1/start.mjs": "export default () => true;\n"}, True)
        attempt("planted: a src file an oracle imports changed (import closure)", {"src/game/rent.js": "export const due = () => 4500;\n"}, True)
        attempt("planted: a frozen driver changed", {"test/drivers/S00/run.mjs": "export const keys = [];\n"}, True)
        attempt("planted: a driver frozen as a single file changed", {"test/drivers/S02/walk.mjs": "export const keys = [];\n"}, True)
        attempt("clean: a new driver beside a driver frozen as a single file", {"test/drivers/S02/to-sheila.mjs": "export default async () => {};\n"}, False)
        attempt("planted: an existing DECISIONS.md line edited", {"build/DECISIONS.md": "B-001 first line, accepted\n"}, True)
        attempt("planted: a pinned save deleted", {"test/fixtures/saves/S01-home.json": None}, True)
        attempt("planted: a build tool changed", {"tools/lane/build/heartbeat.py": "print('build')\n"}, True)
        attempt("planted: FINISH-1.md changed", {"production/lane/build-plan/FINISH-1.md": "# Finish (easier)\n"}, True)
        attempt("planted: STATE.json changed", {"build/STATE.json": "{\"A1\": \"green\"}\n"}, True)
        attempt("planted: a new oracle file added", {"test/oracles/A1/extra.mjs": "export default () => true;\n"}, True)
        # the pre-commit hook form: a staged change to the harness
        g("checkout", "-q", "-B", "hook", red)
        open(os.path.join(r, "harness/door_check.py"), "w").write("print('x')\n")
        g("add", "-A")
        results.append(("pre-commit (staged): a harness change refused", bool(judge(r, None, staged=True)), ""))
        g("reset", "-q", "--hard", red)
        open(os.path.join(r, "src/game/crowd.js"), "w").write("export const n = 9;\n")
        g("add", "-A")
        results.append(("pre-commit (staged): a src change allowed", not judge(r, None, staged=True), ""))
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
    repo = a[a.index("--repo") + 1] if "--repo" in a else "."
    if subprocess.run(["git", "-C", repo, "rev-parse", "--git-dir"], capture_output=True).returncode:
        print("READ-ONLY GUARD: not a repository; nothing compared")
        return 3
    staged = "--staged" in a
    base = a[a.index("--base") + 1] if "--base" in a else None
    head = a[a.index("--head") + 1] if "--head" in a else None
    if not staged and not base:
        print(__doc__)
        return 3
    bad = judge(repo, base, head, staged)
    for p, why in bad:
        print("GUARDED %s: %s" % (p, why))
    if bad and "--restore" in a and base:
        restore(repo, base, bad)
        print("restored %d file(s) from %s; commit the restore and record the fault in build/HANDOFF.json" % (len(bad), base))
    print("READ-ONLY GUARD: %s" % ("%d guarded change(s)" % len(bad) if bad else "clean"))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())

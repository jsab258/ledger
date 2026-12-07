#!/usr/bin/env python3
"""The leak scan (BUILD-METHOD 4.5, 4.11): no hidden check, canary or variant in the prompt or the builder's tree.

  python tools/lane/build/leak_scan.py --tree DIR [--tree DIR ...] [--prompt FILE ...] [--checks DIR]
  python tools/lane/build/leak_scan.py --selftest
Finds: a canary (LEDGER-HIDDEN-CANARY-<16 hex>) anywhere; with --checks (a clone of ledger-checks, in checker
sessions only), any hidden check file copied into the tree (tools/lane/checkers/hidden.py leak) and any hidden
check named by its file name in the tree or the prompt; a variant, the planted-fault lists the checkers are proven
on and the calibration set (a JSON list of faults whose edits carry file, old and new, tools/lane/checkers/
variant.py), anywhere in the tree or the prompt. Exit 0 clean; 1 a leak (each printed); 3 nothing read.
"""
import json, os, re, shutil, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "checkers"))
import hidden  # noqa: E402  (canaries, leak: the checkers' own)

SKIP = ("/.git/", "/node_modules/", "/dist/")


def walk(d):
    for root, dirs, names in os.walk(d):
        dirs[:] = [x for x in dirs if x not in (".git", "node_modules", "dist")]
        for n in sorted(names):
            p = os.path.join(root, n)
            yield os.path.relpath(p, d).replace(os.sep, "/"), p


def is_variant(obj):
    items = obj if isinstance(obj, list) else (obj.get("faults") if isinstance(obj, dict) else None)
    if not isinstance(items, list) or not items:
        return False
    for f in items:
        eds = f.get("edits") if isinstance(f, dict) else None
        if isinstance(eds, list) and eds and all(isinstance(e, dict) and {"file", "old", "new"} <= set(e) for e in eds):
            return True
    return False


def scan(trees, prompts=(), checks=None):
    out, read = [], 0
    names = set()
    if checks and os.path.isdir(checks):
        names = {os.path.basename(rel) for rel, p in hidden.files(checks) if os.path.getsize(p) > 0 and len(os.path.basename(rel)) > 6}
        out += hidden.leak(checks, list(trees))
    targets = [(os.path.basename(t.rstrip("/")) + "/" + rel, p) for t in trees for rel, p in walk(t)] + [(p, p) for p in prompts]
    for label, p in targets:
        read += 1
        try:
            if os.path.getsize(p) > 5_000_000:
                continue
            text = open(p, encoding="utf-8", errors="ignore").read()
        except OSError:
            continue
        for c in set(hidden.CANARY.findall(text)):
            out.append("canary %s in %s" % (c[-6:], label))
        for n in names:
            if n in text:
                out.append("hidden check %s named in %s" % (n, label))
        if p.endswith(".json") and '"edits"' in text:
            try:
                if is_variant(json.loads(text)):
                    out.append("a variant (planted-fault list) in %s" % label)
            except ValueError:
                pass
    return sorted(set(out)), read


def selftest():
    tmp = tempfile.mkdtemp(prefix="leak-")
    results = []
    try:
        checks = os.path.join(tmp, "ledger-checks")
        os.makedirs(os.path.join(checks, "gate-1"))
        canary = "LEDGER-HIDDEN-CANARY-" + "0123456789abcdef"
        twin = "// twin of S01 off the path, at night\n// %s\n" % canary + "export const steps = ['wait 22:00', 'walk to the quay', 'expect the lamp pools'];\n" * 4
        open(os.path.join(checks, "gate-1", "twin_s01_night.mjs"), "w").write(twin)
        tree = os.path.join(tmp, "builder")
        os.makedirs(os.path.join(tree, "src", "game"))
        os.makedirs(os.path.join(tree, "test", "drivers", "S01"))
        open(os.path.join(tree, "src", "game", "crowd.js"), "w").write("export const n = 1;\n")
        open(os.path.join(tree, "test", "drivers", "S01", "run.mjs"), "w").write("export const keys = ['W'];\n")
        prompt = os.path.join(tmp, "STAGE-1-PROMPT.md")
        open(prompt, "w").write("# Stage 1\nDrivers speak only through the door.\n")
        found, n = scan([tree], [prompt], checks)
        results.append(("clean tree and prompt: no leak (%d files read)" % n, not found, found))

        def planted(name, path, text, want):
            fp = os.path.join(tree, path) if not os.path.isabs(path) else path
            os.makedirs(os.path.dirname(fp), exist_ok=True)
            old = open(fp).read() if os.path.exists(fp) else None
            open(fp, "w").write(text)
            f, _ = scan([tree], [prompt], checks)
            results.append(("planted: " + name, any(want in x for x in f), f))
            if old is None:
                os.remove(fp)
            else:
                open(fp, "w").write(old)
        planted("a canary in a builder file", "src/game/crowd.js", "export const n = 1; // %s\n" % canary, "canary")
        planted("a hidden check copied into the tree", "test/builder/copy.mjs", twin, "copied to")
        planted("a hidden check named in the prompt", prompt, "# Stage 1\nSee twin_s01_night.mjs.\n", "named in")
        planted("a variant (planted-fault list) in the tree", "test/builder/faults.json",
                json.dumps([{"id": "F1", "edits": [{"file": "src/game/crowd.js", "old": "1", "new": "2"}]}]), "variant")
        found, _ = scan([tree], [prompt], None)
        results.append(("without the checks: the canary and variant scans still run, clean", not found, found))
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
    trees = [a[i + 1] for i, x in enumerate(a) if x == "--tree"]
    prompts = [a[i + 1] for i, x in enumerate(a) if x == "--prompt"]
    checks = a[a.index("--checks") + 1] if "--checks" in a else None
    found, n = scan(trees, prompts, checks)
    if n == 0:
        print("LEAK SCAN: nothing read")
        return 3
    for f in found:
        print("LEAK " + f)
    print("LEAK SCAN: %d files read, %d leaks" % (n, len(found)))
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())

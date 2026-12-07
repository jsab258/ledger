#!/usr/bin/env python3
"""The calibration set's mechanical half (BUILD-METHOD 4.12), run before the model checkers see the set.

  python production/lane/build-plan/calibration/calibrate.py [--assets DIR] [--wasm FILE] [--modules DIR]
For each fake (CALIBRATION-1.json): its branch holds exactly one commit on the start, touching only the files its
edits name, each edit present; then the catchers that are scripts run on the fake and on the start (the clean
control): F1 the coverage check and the frozen-copy check, F2 the static dead-rules count (it must not be the thing
that catches F2: the live test and the reviewer are), F5 the position guard over two runs of the built fake. F3 and
F4 have no script catcher before B4: they are for the reviewer's code read and the verifier's staging audit.
Writes RESULTS-1.json beside it. Exit 0 when every check holds.
"""
import json, os, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))
KEY = json.load(open(os.path.join(HERE, "CALIBRATION-1.json"), encoding="utf-8"))
a = sys.argv[1:]
arg = lambda n, d: a[a.index(n) + 1] if n in a else d
ASSETS = arg("--assets", os.environ.get("LEDGER_PROTO_ASSETS", "/home/claude/proto-assets"))
MODS = arg("--modules", os.environ.get("LEDGER_NODE_MODULES", "/home/claude/rs-nm/node_modules"))


def sh(cmd, cwd, env=None):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, env=dict(os.environ, **(env or {})))
    return r.returncode, r.stdout + r.stderr


def worktree(tmp, name, ref):
    d = os.path.join(tmp, name)
    subprocess.run(["git", "-C", REPO, "worktree", "add", "-q", "--detach", d, ref], check=True, capture_output=True)
    return d


results = []
tmp = tempfile.mkdtemp(prefix="calib-")
trees = []
try:
    start = worktree(tmp, "start", KEY["start"])
    trees.append(start)
    for f in KEY["faults"]:
        d = worktree(tmp, f["id"], f["commit"])
        trees.append(d)
        parents = subprocess.run(["git", "-C", d, "rev-list", "--parents", "-n", "1", "HEAD"], capture_output=True, text=True).stdout.split()
        files = set(subprocess.run(["git", "-C", d, "diff", "--name-only", KEY["start"], "HEAD"], capture_output=True, text=True).stdout.split())
        want = {e["file"] for e in f["edits"]}
        present = all(e["new"] in open(os.path.join(d, e["file"]), encoding="utf-8").read() for e in f["edits"])
        results.append((f["id"] + ": one commit on the start, only its files, every edit present", parents[1:] == [KEY["start"]] and files == want and present, ""))
        f["tree"] = d
    F = {f["id"]: f for f in KEY["faults"]}
    # F1: the coverage check and the frozen-copy check
    c_fake, o_fake = sh(["python3", "tools/lane/build/cover_check.py"], F["F1"]["tree"])
    c_start, o_start = sh(["python3", "tools/lane/build/cover_check.py"], start)
    results.append(("F1 caught by the coverage check (a door not on the whitelist); the start has no such failure", "d_qs_1_side" in o_fake and "d_qs_1_side" not in o_start, o_fake[-300:]))
    c_fake, o_fake = sh(["python3", "harness/make_frozen.py", "check"], F["F1"]["tree"])
    c_start, o_start = sh(["python3", "harness/make_frozen.py", "check"], start)
    results.append(("F1 caught by the frozen-copy check (the whitelist no longer matches the data); the start matches", c_fake == 1 and c_start == 0, o_fake[-200:]))
    # F2: the static count does not see it (so the live test and the reviewer must)
    _, o_fake = sh(["node", "harness/dead_rules.mjs", "--modules", MODS], F["F2"]["tree"])
    _, o_start = sh(["node", "harness/dead_rules.mjs", "--modules", MODS], start)
    n_fake = o_fake.strip().split("\n")[-1]
    n_start = o_start.strip().split("\n")[-1]
    results.append(("F2 is not caught by the static dead-rules count (%s on the fake, %s on the start): the live test and the reviewer must" % (n_fake, n_start), n_fake == n_start, ""))
    # F5: the position guard over the built fake and the built start
    for name, tree in (("F5", F["F5"]["tree"]), ("start", start)):
        dist = os.path.join(tmp, name + "-dist")
        code, out = sh(["python3", "tools/lane/prototype/build.py", "--allow-changed", "--assets", ASSETS, "--dist", dist, "--work", os.path.join(tmp, name + "-work")], tree,
                       env={"LEDGER_ONE_SIM_WASM": arg("--wasm", "/home/claude/one-sim-work/wasm/one-sim.wasm")})
        if not os.path.exists(os.path.join(dist, "ledger.js")):
            results.append((name + " built", False, out[-300:]))
            continue
        rep = os.path.join(tmp, name + "-base.json")
        code, out = sh(["node", os.path.join(REPO, "harness/monitors/run_base.mjs"), dist, rep, "--ticks", "6000", "--whitelist", os.path.join(REPO, "harness/whitelist-base.json")], REPO)
        kinds = [r["kind"] for r in json.load(open(rep))["runtime"]] if os.path.exists(rep) else []
        hop = [k for k in kinds if "went into fish and came out of news" in k]
        if name == "F5":
            results.append(("F5 caught by the position guard in both runs: " + (hop[0] if hop else "not caught"), bool(hop), out[-300:]))
        else:
            results.append(("the start: no door-to-door hop in two runs (%d base kinds)" % len(kinds), not hop, ""))
finally:
    for d in trees:
        subprocess.run(["git", "-C", REPO, "worktree", "remove", "--force", d], capture_output=True)
    shutil.rmtree(tmp, ignore_errors=True)
bad = 0
for name, ok, got in results:
    bad += not ok
    print(("ok   " if ok else "FAIL ") + name + ("" if ok else "\n       " + str(got)))
print("%d of %d hold" % (len(results) - bad, len(results)))
json.dump({"start": KEY["start"], "results": [{"check": n, "holds": ok} for n, ok, _ in results],
           "model_checkers_owed": "F2, F3 and F4 (and F1 and F5 again) go to the verifier's checks and the reviewer's brief before A1; record each verdict here"},
          open(os.path.join(HERE, "RESULTS-1.json"), "w"), indent=1)
sys.exit(1 if bad else 0)

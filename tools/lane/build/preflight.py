#!/usr/bin/env python3
"""The preflight for every build slice (EFFICIENCY-1 section 3, change 2; build.md step 1b).

  python3 tools/lane/build/preflight.py STEP --copy /home/claude/builder --state build/STATE.json
          [--ready-start /home/claude/ready-start] [--base origin/stage-1-build] [--minutes 15]
          [--only O1,O3] [--oracle-args "DIST ..."] [--out /home/claude/preflight-STEP.json]
  python3 tools/lane/build/preflight.py --selftest

Before the builder starts, five checks, each named in the output:
  start    the ready-made start assembled: ready_start.py check --out READY_START exits 0;
  merge    the merge of BASE into the builder's copy is clean: no merge in progress, no unmerged path, BASE an
           ancestor of the copy's HEAD (a merge that was aborted leaves it behind, and that fails);
  oracles  the step's oracles run, red, on the builder's copy: node test/oracles/STEP/run.mjs --out OUT within
           --minutes; OUT holds a result for each oracle, none of them "no result line" (an oracle that crashed
           has not run), and at least one fails; if every oracle already passes, the last line says so;
  harness  no harness_due piece in STATE.json is still open whose "before" step is STEP or comes before it in
           STATE.json's order of steps (a side task, not one of the steps, passes this check);
  reuse    reuse first (his yes of 14 Dec 2026): in the builder's copy, STEP is swept in
           production/lane/build-plan/EARLIER-WORK.json and its block names every earlier work listed for it
           (tools/lane/build/reuse_check.py; a side task passes).
The oracles are not run when start or merge failed (their run would prove nothing and cost minutes).
Prints one JSON line with every check's result, then "PREFLIGHT OK" or "PREFLIGHT FAILED: <reasons>".
Exit codes: 0 all five hold; 1 a check failed (the session exits as the start rule does, counting no attempt);
2 usage. It reads the copy and STATE.json and writes only OUT, outside every copy.
"""
import json, os, shlex, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
_RED_CHECK = True  # the selftest turns it off once, as its planted fault


def run(cmd, cwd=None, timeout=None, env=None):
    try:
        r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=timeout, env=env)
        return r.returncode, (r.stdout or "") + (r.stderr or "")
    except subprocess.TimeoutExpired:
        return "timeout", ""
    except OSError as e:
        return "not started", str(e)


def last_line(text):
    lines = [x for x in (text or "").strip().splitlines() if x.strip()]
    return lines[-1][:300] if lines else "no output"


def check_start(ready_start, runner=run):
    code, text = runner([sys.executable, os.path.join(HERE, "ready_start.py"), "check", "--out", ready_start])
    if code == 0:
        return True, "the ready-made start matches harness/ready-start.json"
    return False, "the ready-made start: ready_start.py check exit %s: %s" % (code, last_line(text))


def check_merge(copy, base, runner=run):
    if not os.path.isdir(copy):
        return False, "no builder's copy at %s" % copy
    code, _ = runner(["git", "-C", copy, "rev-parse", "-q", "--verify", "MERGE_HEAD"])
    if code == 0:
        return False, "a merge is in progress in the builder's copy"
    code, text = runner(["git", "-C", copy, "diff", "--name-only", "--diff-filter=U"])
    if code != 0:
        return False, "git diff failed in the builder's copy: %s" % last_line(text)
    if text.strip():
        return False, "unmerged paths in the builder's copy: %s" % ", ".join(text.split()[:5])
    code, text = runner(["git", "-C", copy, "rev-parse", "-q", "--verify", base + "^{commit}"])
    if code != 0:
        return False, "%s is not known in the builder's copy" % base
    code, _ = runner(["git", "-C", copy, "merge-base", "--is-ancestor", base, "HEAD"])
    if code != 0:
        return False, "%s is not merged into the builder's copy (a conflict aborted, or no merge made)" % base
    return True, "%s merged cleanly" % base


# The oracles load the builder's driver code, so they run with no credential in reach (advisor, 17 Dec 2026: they ran
# with the heartbeat's whole environment, LEDGER_CLAUDE_KEY included).
SECRET_VARS = ("LEDGER_CLAUDE_KEY", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "CLAUDE_CODE_OAUTH_TOKEN")


def keyless(base=None, **extra):
    env = dict(os.environ if base is None else base)
    for k in SECRET_VARS:
        env.pop(k, None)
    env.update(extra)
    return env


def check_oracles(step, copy, ready_start, out, minutes, only=None, extra=(), node="node", runner=run):
    script = os.path.join(copy, "test", "oracles", step, "run.mjs")
    if not os.path.exists(script):
        return False, "no oracles at test/oracles/%s/run.mjs in the builder's copy" % step, None
    if not extra:
        try:
            head = open(script, encoding="utf-8").read(600)
        except OSError:
            head = ""
        if "run.mjs DIST" in head:
            # A4 and A5's runners take the built game folder first; with none given the check is not run here
            # (the verifier ran and calibrated these oracles when it opened the step), never failed on it
            return True, "oracles not run here: the runner takes the built game (DIST) and none was given; the verifier calibrated them at opening", None
    if os.path.exists(out):
        os.remove(out)
    cmd = [node, script] + list(extra) + ["--out", out] + (["--only", only] if only else [])
    env = keyless(LEDGER_READY_START=ready_start, LEDGER_NODE_MODULES=os.path.join(ready_start, "node_modules"))
    code, text = runner(cmd, cwd=copy, timeout=minutes * 60, env=env)
    if code == "timeout":
        return False, "the oracles did not finish within %g minutes" % minutes, None
    if code == "not started":
        return False, "the oracles could not start: %s" % text[:200], None
    try:
        data = json.load(open(out, encoding="utf-8"))
        # a step's runner writes either {"step", "results": [...]} (A1 to A3) or a bare list of results (A4): both are read
        res = data if isinstance(data, list) else (data.get("results") or data.get("verdicts") or [])  # A5 writes {verdicts, records}
    except (OSError, ValueError, AttributeError):
        return False, "the oracles wrote no result file (exit %s: %s)" % (code, last_line(text)), None
    if not res:
        return False, "the oracles' result file holds no result", None
    crashed = [str(r.get("oracle", "?")) for r in res if not isinstance(r, dict) or str(r.get("detail", "")).startswith("no result line")]
    if crashed:
        return False, "oracles that did not run (no result line): %s" % ", ".join(crashed[:5]), res
    fails = [r for r in res if not r.get("pass")]
    if _RED_CHECK and not fails:
        return False, "the step's oracles already pass on the builder's copy (%d of %d): nothing is red" % (len(res), len(res)), res
    return True, "the oracles ran: %d of %d red" % (len(fails), len(res)), res


def check_harness(step, state):
    steps = [s.get("id") for s in state.get("steps", [])]
    if step not in steps:
        return True, "%s is not one of the steps (a side task): no harness piece applies" % step
    i = steps.index(step)
    open_ = [h for h in state.get("harness_due", []) if not h.get("done") and h.get("status") != "done"
             and h.get("before") in steps and steps.index(h["before"]) <= i]
    if open_:
        return False, "harness pieces due before %s still open: %s" % (
            step, "; ".join("%s (before %s)" % (h.get("piece", "?")[:120], h["before"]) for h in open_))
    return True, "no harness piece open before %s" % step


def check_reuse(step, copy, state):
    steps = [s.get("id") for s in state.get("steps", [])]
    if step not in steps:
        return True, "%s is not one of the steps (a side task): no reuse check" % step
    sys.path.insert(0, HERE)
    import reuse_check
    try:
        data, prompt = reuse_check.load(copy)
    except (OSError, ValueError) as e:
        return False, "the earlier-work list or the plan could not be read in the copy: %s" % e
    ok, why = reuse_check.check_step(step, data, prompt)
    return (True, "%s swept and names its earlier work" % step) if ok else (False, "; ".join(why))


def preflight(step, copy, state, ready_start, base, out, minutes, only=None, extra=(), node="node", runner=run):
    res = {"step": step}
    ok_s, res["start"] = check_start(ready_start, runner)
    ok_m, res["merge"] = check_merge(copy, base, runner)
    ok_h, res["harness"] = check_harness(step, state)
    ok_r, res["reuse"] = check_reuse(step, copy, state)
    if ok_s and ok_m:
        ok_o, res["oracles"], _ = check_oracles(step, copy, ready_start, out, minutes, only, extra, node, runner)
    else:
        ok_o, res["oracles"] = False, "not run: the start or the merge failed"
    res["ok"] = ok_s and ok_m and ok_o and ok_h and ok_r
    res["failed"] = [k for k, ok in (("start", ok_s), ("merge", ok_m), ("oracles", ok_o), ("harness", ok_h), ("reuse", ok_r)) if not ok]
    return res


def selftest():
    global _RED_CHECK
    out = []
    def chk(name, ok, info=""):
        out.append((name, bool(ok), info))
    stub = lambda code, text="": (lambda cmd, **kw: (code, text))
    chk("start: the check's exit 0 holds", check_start("/x", stub(0))[0])
    chk("start planted: a difference (exit 1) fails, with its last line", check_start("/x", stub(1, "DIFF people.jpg"))[0] is False
        and "DIFF people.jpg" in check_start("/x", stub(1, "DIFF people.jpg"))[1])
    chk("start planted: nothing to check (exit 3) fails", check_start("/x", stub(3, "NOTHING"))[0] is False)
    chk("start: the real check, run on an empty folder, fails (never reads as good)",
        check_start(tempfile.mkdtemp())[0] is False)

    d = tempfile.mkdtemp()
    g = lambda *a, cwd=None: subprocess.run(["git", "-C", cwd or d] + list(a), capture_output=True, text=True)
    base_repo = os.path.join(d, "repo")
    os.makedirs(base_repo)
    g("init", "-q", "-b", "stage-1-build", cwd=base_repo)
    g("config", "user.email", "t@t.invalid", cwd=base_repo)
    g("config", "user.name", "t", cwd=base_repo)
    open(os.path.join(base_repo, "a.txt"), "w").write("one\n")
    g("add", "a.txt", cwd=base_repo)
    g("commit", "-q", "-m", "base", cwd=base_repo)
    g("branch", "wip", cwd=base_repo)
    open(os.path.join(base_repo, "a.txt"), "w").write("two\n")
    g("commit", "-q", "-am", "base moves", cwd=base_repo)
    g("checkout", "-q", "wip", cwd=base_repo)
    open(os.path.join(base_repo, "a.txt"), "w").write("mine\n")
    g("commit", "-q", "-am", "builder", cwd=base_repo)
    chk("merge planted: the base not merged into the copy fails", check_merge(base_repo, "stage-1-build")[0] is False)
    g("merge", "-q", "stage-1-build", "-m", "m", cwd=base_repo)
    chk("merge planted: a merge left in conflict fails", check_merge(base_repo, "stage-1-build")[0] is False,
        check_merge(base_repo, "stage-1-build")[1])
    g("merge", "--abort", cwd=base_repo)
    chk("merge planted: a conflict aborted (the old 'go on without it') fails", check_merge(base_repo, "stage-1-build")[0] is False)
    g("merge", "-q", "-X", "theirs", "stage-1-build", "-m", "m", cwd=base_repo)
    chk("merge: a clean merge of the base holds", check_merge(base_repo, "stage-1-build")[0], check_merge(base_repo, "stage-1-build")[1])
    chk("merge planted: no copy fails", check_merge(os.path.join(d, "none"), "stage-1-build")[0] is False)

    copy = os.path.join(d, "copy")
    os.makedirs(os.path.join(copy, "test", "oracles", "A4"))
    res_out = os.path.join(d, "pre.json")
    def oracle_set(results, sleep=0):
        body = "import json,sys,time\ntime.sleep(%r)\na=sys.argv\nopen(a[a.index('--out')+1],'w').write(json.dumps({'step':'A4','results':%r}))\nsys.exit(0 if all(r['pass'] for r in %r) else 1)\n" % (sleep, results, results)
        open(os.path.join(copy, "test", "oracles", "A4", "run.mjs"), "w").write(body)
    py = sys.executable
    oracle_set([{"oracle": "O1", "pass": True, "detail": "guard"}, {"oracle": "O2", "pass": False, "detail": "door unreached"}])
    r = check_oracles("A4", copy, "/rs", res_out, 1, node=py)
    chk("oracles: run and red (one regression guard passing, one failing) holds", r[0], r[1])
    oracle_set([{"oracle": "O1", "pass": True, "detail": "x"}, {"oracle": "O2", "pass": True, "detail": "y"}])
    r = check_oracles("A4", copy, "/rs", res_out, 1, node=py)
    chk("oracles planted: every oracle already passing fails, and says so", r[0] is False and "already pass" in r[1], r[1])
    _RED_CHECK = False
    try:
        r2 = check_oracles("A4", copy, "/rs", res_out, 1, node=py)
    finally:
        _RED_CHECK = True
    chk("planted: with the red check turned off, the all-passing set goes through (caught)", r2[0] is True)
    oracle_set([{"oracle": "O1", "pass": False, "detail": "no result line: SyntaxError"}, {"oracle": "O2", "pass": False, "detail": "x"}])
    r = check_oracles("A4", copy, "/rs", res_out, 1, node=py)
    chk("oracles planted: an oracle that crashed (no result line) fails", r[0] is False and "O1" in r[1], r[1])
    oracle_set([])
    chk("oracles planted: an empty result set fails", check_oracles("A4", copy, "/rs", res_out, 1, node=py)[0] is False)
    seen = {}
    def spy(cmd, cwd=None, timeout=None, env=None):
        seen.update(env or {})
        return 9, "x"
    saved = {k: os.environ.get(k) for k in SECRET_VARS}
    os.environ.update({k: "planted-not-a-key" for k in SECRET_VARS})
    try:
        check_oracles("A4", copy, "/rs", res_out, 1, node=py, runner=spy)
    finally:
        for k, v in saved.items():
            os.environ.pop(k, None) if v is None else os.environ.__setitem__(k, v)
    chk("oracles: the builder's code runs with no credential in its environment",
        bool(seen) and not any(k in seen for k in SECRET_VARS) and seen.get("LEDGER_READY_START") == "/rs")
    open(os.path.join(copy, "test", "oracles", "A4", "run.mjs"), "w").write("import json,sys\na=sys.argv\nopen(a[a.index('--out')+1],'w').write(json.dumps([{'oracle':'O1','pass':False,'detail':'x'},{'oracle':'O2','pass':True,'detail':'y'}]))\nsys.exit(1)\n")
    r = check_oracles("A4", copy, "/rs", res_out, 1, node=py)
    chk("oracles: a runner that writes a bare list of results (A4's form) is read: 1 of 2 red", r[0] is True and "1 of 2" in r[1], r[1])
    open(os.path.join(copy, "test", "oracles", "A4", "run.mjs"), "w").write("import json,sys\na=sys.argv\nopen(a[a.index('--out')+1],'w').write(json.dumps([]))\nsys.exit(1)\n")
    chk("oracles planted: an empty bare list fails", check_oracles("A4", copy, "/rs", res_out, 1, node=py)[0] is False)
    open(os.path.join(copy, "test", "oracles", "A4", "run.mjs"), "w").write("// node test/oracles/A5/run.mjs DIST [--out RESULT.json]\nimport json,sys\nsys.exit(9)\n")
    r = check_oracles("A4", copy, "/rs", res_out, 1, node=py)
    chk("oracles: a runner that takes DIST, with none given, is not run here and does not fail the slice", r[0] is True and "not run here" in r[1], r[1])
    open(os.path.join(copy, "test", "oracles", "A4", "run.mjs"), "w").write("import json,sys\na=sys.argv\nopen(a[a.index('--out')+1],'w').write(json.dumps({'verdicts':[{'oracle':'O1','pass':False},{'oracle':'O2','pass':False}],'records':[]}))\nsys.exit(1)\n")
    r = check_oracles("A4", copy, "/rs", res_out, 1, node=py)
    chk("oracles: A5's {verdicts, records} form is read: 2 of 2 red", r[0] is True and "2 of 2" in r[1], r[1])
    open(os.path.join(copy, "test", "oracles", "A4", "run.mjs"), "w").write("import sys\nsys.exit(1)\n")
    chk("oracles planted: no result file fails", check_oracles("A4", copy, "/rs", res_out, 1, node=py)[0] is False)
    oracle_set([{"oracle": "O1", "pass": False, "detail": "x"}], sleep=5)
    chk("oracles planted: a run past its minutes fails", check_oracles("A4", copy, "/rs", res_out, 0.02, node=py)[0] is False)
    chk("oracles planted: a step with no oracles fails", check_oracles("A5", copy, "/rs", res_out, 1, node=py)[0] is False)

    st = {"steps": [{"id": i} for i in ("A1", "A2", "A3", "A4a", "A4")],
          "harness_due": [{"piece": "perturbations", "before": "A4"}, {"piece": "keyframes", "before": "A2", "status": "done", "done": {"at": "x"}}]}
    chk("harness: a piece due before a later step does not hold A3 up", check_harness("A3", st)[0])
    chk("harness planted: a piece due before A4 and open fails A4", check_harness("A4", st)[0] is False)
    chk("harness: a done piece is not open", check_harness("A2", st)[0])
    st2 = dict(st, harness_due=[{"piece": "hardening", "before": "A2"}])
    chk("harness planted: a piece due before an earlier step and still open fails A4a", check_harness("A4a", st2)[0] is False)
    chk("harness: a side task passes", check_harness("side-3", st2)[0])

    rc = os.path.join(d, "reusecopy")
    os.makedirs(os.path.join(rc, "production", "lane", "build-plan"))
    open(os.path.join(rc, "production", "lane", "build-plan", "STAGE-1-PROMPT.md"), "w").write(
        "## 5. The steps\n\n### A3 Three\nReads: tools/a.py.\n\n### A4 Four\nReads: nothing.\n")
    open(os.path.join(rc, "production", "lane", "build-plan", "EARLIER-WORK.json"), "w").write(json.dumps(
        {"swept": {"A3": "2026-12-14 x", "A4": "2026-12-14 x"}, "entries": [{"id": "E1", "where": ["tools/a.py"], "serves": ["A3", "A4"]}]}))
    chk("reuse: a swept step naming its earlier work passes", check_reuse("A3", rc, st)[0])
    chk("reuse planted: a step not naming its earlier work fails, naming the entry", check_reuse("A4", rc, st)[0] is False and "E1" in check_reuse("A4", rc, st)[1])
    chk("reuse planted: a step not swept fails", check_reuse("A2", rc, st)[0] is False)
    chk("reuse planted: a copy without the list fails", check_reuse("A3", os.path.join(d, "none"), st)[0] is False)
    chk("reuse: a side task passes", check_reuse("side-3", rc, st)[0])
    r = preflight("A4", copy, st, "/rs", "stage-1-build", res_out, 1, node=py, runner=lambda c, **k: (1, "x"))
    chk("planted: the reuse check failing fails the preflight and is named", r["ok"] is False and "reuse" in r["failed"], json.dumps(r))

    oracle_set([{"oracle": "O1", "pass": False, "detail": "x"}])
    def fake(cmd, **kw):
        if "ready_start.py" in " ".join(cmd):
            return 1, "MISSING node_modules"
        return run(cmd, **kw)
    r = preflight("A4", copy, st, "/rs", "stage-1-build", res_out, 1, node=py, runner=fake)
    chk("planted: with the start failing, the oracles are not run and the preflight fails",
        r["ok"] is False and r["oracles"].startswith("not run") and "start" in r["failed"], json.dumps(r))
    bad = 0
    for name, ok, info in out:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else " (" + info + ")"))
    print("%d of %d hold" % (len(out) - bad, len(out)))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if "--selftest" in a:
        return selftest()
    arg = lambda k, d=None: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else d
    if not a or a[0].startswith("--") or not arg("--copy") or not arg("--state"):
        print(__doc__)
        return 2
    step = a[0]
    state = json.load(open(arg("--state"), encoding="utf-8"))
    out = arg("--out", "/home/claude/preflight-%s.json" % step)
    r = preflight(step, arg("--copy"), state, arg("--ready-start", "/home/claude/ready-start"), arg("--base", "origin/stage-1-build"),
                  out, float(arg("--minutes", "15")), arg("--only"), shlex.split(arg("--oracle-args", "") or ""))
    print(json.dumps(r))
    print("PREFLIGHT OK" if r["ok"] else "PREFLIGHT FAILED: " + "; ".join("%s: %s" % (k, r[k]) for k in r["failed"]))
    return 0 if r["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())

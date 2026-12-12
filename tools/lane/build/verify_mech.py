#!/usr/bin/env python3
"""The verifier's mechanical checks in one command (AUDIT-1 efficiency lesson 1; build/notes/VERIFY-MECH-NOTE.md).

  python3 tools/lane/build/verify_mech.py STEP --copy DIR [--trusted /home/claude/trusted]
          [--state build/STATE.json] [--ready-start /home/claude/ready-start] [--base origin/stage-1-build]
          [--branch origin/stage-1-wip/STEP] [--out /home/claude/verify-STEP.json] [--scratch /home/claude/vm-STEP]
          [--minutes 20] [--budget 45] [--ticks 6000] [--regress A1,A4] [--only c2,c4] [--resume] [--node node]
  python3 tools/lane/build/verify_mech.py --selftest

COPY is the verifier's own worktree of stage-1-wip/STEP, already brought up to date with stage-1-build (verify.md:
a merge needs judgement when it conflicts, so the session makes it). The command then runs, in BUILD-METHOD 4.5's
order, every check a verifier has run by hand since A1, and writes one verdict file:
  start  the ready-made start still matches (ready_start.py check), and the copy is up to date with BASE;
  build  the game built from the copy (node build.mjs --out SCRATCH/dist), its build id;
  c1     the guards: the read-only guard from the trusted copy over merge-base(BRANCH, BASE)..BRANCH; the commit
         guard over the same range; HANDOFF.json's faults empty; the pushed history kept (the red commit and every
         checkpoint STATE.json records for STEP are ancestors of BRANCH: a force-push breaks that);
  c2     the step's oracles twice on each seed (once per seed with --seed where the runner takes it, else the whole
         runner twice); the pass lists compared run by run, and every detail; a verdict that differs between runs is
         re-run (--reruns) and reported as "k of n" passes; an oracle whose only miss is a judge owed ("judge owed",
         "no verdicts record") is flagged and listed as judged, never failed;
  c3     the second route: the runner twice on each seed with --route pick, where it takes --route; where it takes
         none but its oracles apply the route themselves from LEDGER_ROUTE (C5's routedDoor; the folder's README
         or runner header names it), the env form is used (LEDGER_ROUTE=pick, or the shell's own route name); a red
         is re-run alone with --only and --seed where the runner takes them and reported "failed k of n"; a route
         the harness refuses for the run is flagged, never failed; the records must show the route applied; else n/a
         (steps that prove no story or lab run two seeds instead, 4.5);
  c4     the targeted regression: every green step before STEP (or --regress), its oracles once; a failure re-run once,
         then, if it still fails, run on stage-1-build's head built the same way: failing there too is flagged (a
         finding or the box's noise, the verifier's ruling, 4.5 "Findings"), passing there is this step's failure;
  c5     the invariants a script can run: door outputs of every run against the contract (door_check.py), the
         determinism lint, the numbers lint and the data validator (from A3), the static dead-rules count (from A2),
         and the monitors (monitors/run_base.mjs, twice, --ticks logic steps) on the branch's build and the head's,
         every breach kind the head does not show flagged;
  c6     the audits' inputs: the new build/DECISIONS.md lines (always flagged for the verifier's ruling), the coverage
         check (cover_check.py), the data files the step changed and their added lines naming triggers, overrides,
         goals, money holders, deeds, doors or spawn points (flagged for reading);
  c7     the hand-off check (handoff_check.py --step), the step's COVERAGE-1.csv rows with no code home yet and no
         touched file naming them (flagged for the verifier to home by reading), and any save version changed in the
         diff (flagged: its converter and migration test are the verifier's to see).
Each check's status is pass, fail, flagged, n/a or not run (with its reason). The verdict: fail when any check
fails; flagged when any is flagged or a check that applies did not run; pass only when every check that applies
passed. A guard breach in c1 stops every later check that runs the copy's code (its oracles cannot be trusted).
Nothing here rules: what is flagged goes to the verifier's judgement, and so do the checks verify.md keeps.

Output: --out (JSON: step, commits, build ids, checks), and on stdout at most about 40 lines: one line a check, the
flagged and failed details, then "VERIFY-MECH: pass|flagged|fail". --budget minutes after the start no new check
begins (the rest "not run: budget"); with --resume a later run keeps every check already in --out whose BRANCH and
BASE commits and the copy's tree are unchanged and runs the rest. Exit 0 pass; 1 fail; 2 flagged or incomplete; 3 usage or nothing run.
It writes only --out (after every check, so a run cut off at the lease's limit keeps what it finished) and --scratch:
builds, results, the door logs (every step's STEP_LOG_DIR is pointed at SCRATCH/doorlogs/STEP) and a head worktree it
removes at the end. --resume keeps a check only when BRANCH, BASE and the copy's tree are all unchanged.
"""
import glob, json, os, re, shutil, subprocess, sys, tempfile, time

HERE = os.path.dirname(os.path.abspath(__file__))
SEEDS_DEFAULT = [1990, 20261207]          # test/oracles/A1/lib.mjs SEEDS; read from there when present
FROM = {"dead_rules": "A2", "numbers": "A3", "data_validator": "A3"}   # BUILD-METHOD 4.5 "Invariants from their step"
# any key or value naming these, as a substring (routine overrides, key_holder, door_id, "kind": "trigger" all count)
DATA_WORDS = re.compile(r"(trigger|override|routine|goal|inject|holder|deed|door|spawn)", re.I)
# any version number set or changed in code or data (BRIDGE_SAVE_VERSION = 2, "version": 3, saveVersion: 5): flagged
# broadly on purpose, since a missed bump skips the converter and migration check
SAVE_RX = re.compile(r"version\w*[\"']?\s*[=:]\s*\d+", re.I)


# ---- running things ------------------------------------------------------------------------------------------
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
    return lines[-1][:240] if lines else "no output"


def git(copy, *a, runner=run):
    return runner(["git", "-C", copy] + list(a))


def is_ancestor(copy, a, b, runner=run):
    return git(copy, "merge-base", "--is-ancestor", a, b, runner=runner)[0] == 0


def check(status, detail, **more):
    d = {"status": status, "detail": detail}
    d.update(more)
    return d


# ---- reading a step's runner -----------------------------------------------------------------------------------
def runner_shape(copy, step):
    """What the step's run.mjs takes, from its header: (path or None, needs DIST, takes --seed, takes --route)."""
    p = os.path.join(copy, "test", "oracles", step, "run.mjs")
    if not os.path.exists(p):
        return None, False, False, False
    head = open(p, encoding="utf-8", errors="replace").read(1500)
    return p, "run.mjs DIST" in head, "--seed" in head, "--route" in head


def seeds_of(copy):
    try:
        m = re.search(r"SEEDS\s*=\s*\[([0-9,\s]+)\]", open(os.path.join(copy, "test", "oracles", "A1", "lib.mjs"), encoding="utf-8").read())
        return [int(x) for x in m.group(1).split(",") if x.strip()] if m else SEEDS_DEFAULT
    except OSError:
        return SEEDS_DEFAULT


def read_json(out):
    try:
        return json.load(open(out, encoding="utf-8"))
    except (OSError, ValueError):
        return None


def read_results(out):
    """A runner's result file in any of its three shapes (preflight.py reads the same): {oracle: (pass, detail)}."""
    data = read_json(out)
    res = data if isinstance(data, list) else (data.get("results") or data.get("verdicts") or []) if isinstance(data, dict) else []
    got = {}
    for r in res:
        if isinstance(r, dict):
            got[str(r.get("oracle", "?"))] = (bool(r.get("pass")), json.dumps(r.get("detail"), sort_keys=True))
    return got


# A judged half of an oracle (verify.md, VERIFY-MECH-NOTE): until a person's record is given the oracle reports
# pass false with one of these phrasings. It is the verifier's red, not the game's; a machine miss beside it still
# stands (C5's README: "a machine fail stands; a judge may only add fails").
JUDGE_OWED = ("judge owed", "no verdicts record", "no record at")
# A route the harness refuses for a particular run (C5's H starts at the title, where the clock is outside S01's
# window): the amendment's own rule is "not valid for that run, picked again, never against the game".
ROUTE_INVALID = re.compile(r"error:\s*(route [A-Z]:|[A-Z] cannot carry|no such route|route [A-Z] is not built)", re.I)


def route_not_valid(detail_text):
    return bool(ROUTE_INVALID.search((detail_text or "").replace("\\n", " ")))


def judge_owed(detail_text):
    """True only when every miss in the detail is the judge's to supply, never when a machine miss is beside it."""
    try:
        d = json.loads(detail_text)
    except (TypeError, ValueError):
        return any(p in (detail_text or "").lower() for p in JUDGE_OWED)
    misses = d.get("misses") if isinstance(d, dict) else None
    if isinstance(misses, list) and misses:
        return all(any(p in str(m).lower() for p in JUDGE_OWED) for m in misses)
    return any(p in json.dumps(d).lower() for p in JUDGE_OWED)


def runner_takes(copy, step, flag):
    """Whether the step's runner header names a flag (--seed, --route, --only)."""
    try:
        return flag in open(os.path.join(copy, "test", "oracles", step, "run.mjs"), encoding="utf-8", errors="replace").read(1500)
    except OSError:
        return False


ROUTE_INTERNAL = re.compile(r"route:\s*internal\b", re.I)


def internal_route(copy, step):
    """A runner with no --route whose oracles apply the second route themselves, from LEDGER_ROUTE (C5's c5lib)."""
    d = os.path.join(copy, "test", "oracles", step)
    try:
        names = os.listdir(d)
    except OSError:
        return False
    for f in names:
        if not f.endswith((".mjs", ".js", ".md")):
            continue
        try:
            t = open(os.path.join(d, f), encoding="utf-8", errors="replace").read()
        except OSError:
            continue
        if ROUTE_INTERNAL.search(t) or "LEDGER_ROUTE" in t:
            return True
    return False


def _route_flags(obj, in_applied=False):
    """(shown, unshown) from one parsed detail: only keys that describe a route count.

    routeApplied true is shown, false or null is an explicit not-applied; an applied null or false is not
    applied; complete true counts only inside an applied object or beside the route's own name, never as a
    stray key. Any explicit not-applied anywhere in the detail decides, even beside a shown one.
    """
    shown, unshown = False, False

    def walk(o, in_applied):
        nonlocal shown, unshown
        if isinstance(o, dict):
            if "routeApplied" in o:
                if o["routeApplied"] is True:
                    shown = True
                else:
                    unshown = True
            if "applied" in o:
                a = o["applied"]
                if a is None or a is False:
                    unshown = True
                elif a is True:
                    shown = True
                elif isinstance(a, dict):
                    walk(a, True)
            if in_applied and "complete" in o:
                if o["complete"] is True:
                    shown = True
                else:
                    unshown = True
            elif "complete" in o and o.get("route"):
                if o["complete"] is True:
                    shown = True
                else:
                    unshown = True
            for k, v in o.items():
                if k not in ("routeApplied", "applied", "complete"):
                    walk(v, in_applied)
        elif isinstance(o, list):
            for v in o:
                walk(v, in_applied)

    walk(obj, in_applied)
    return shown, unshown


def route_evidence(raw, got):
    """shown / unshown / missing: whether one route run's file shows the route applied.

    Every oracle's own detail and the top-level records array (A5, A6) are read. An explicit not-applied
    anywhere is "unshown" even when another oracle shows it; "shown" needs at least one route's evidence.
    """
    shown = unshown = False
    for _, d in (got or {}).values():
        try:
            obj = json.loads(d)
        except (TypeError, ValueError):
            obj = d
        if isinstance(obj, str):
            low = obj.lower()
            unshown = unshown or any(x in low for x in ('"routeapplied": false', '"applied": null', '"complete": false'))
            # a bare complete in text does not say what it describes; only routeApplied true is shown here
            shown = shown or '"routeapplied": true' in low
            continue
        s, u = _route_flags(obj)
        shown, unshown = shown or s, unshown or u
    if isinstance(raw, dict) and isinstance(raw.get("records"), list):
        s, u = _route_flags(raw["records"])
        shown, unshown = shown or s, unshown or u
    if unshown:
        return "unshown"
    if shown:
        return "shown"
    return "missing"


def only_id(oracle):
    """The oracle's O-number: O6 from 'C5-O6 the grey-day view ...', never the text after the last hyphen."""
    m = re.search(r"\bO\d+\b", oracle or "")
    return m.group(0) if m else oracle


class Ctx:
    def __init__(self, step, copy, trusted, state, ready, base, branch, scratch, minutes, budget, ticks, node,
                 reruns=2, runner=run, regress=None):
        self.step, self.copy, self.trusted, self.state = step, copy, trusted, state
        self.ready, self.base, self.branch, self.scratch = ready, base, branch, scratch
        self.minutes, self.budget, self.ticks, self.node, self.reruns = minutes, budget, ticks, node, reruns
        self.runner, self.regress, self.t0 = runner, regress, time.time()
        self.dist = {}          # "branch" / "head" -> dist folder
        self.build_ids = {}
        self.head_copy = None
        self.n = 0              # result files written
        self.last_raw = None    # the last run's result file, for check 3's records
        self.env = dict(os.environ, LEDGER_READY_START=ready, LEDGER_NODE_MODULES=os.path.join(ready, "node_modules"))
        # a route exported by the shell colours only check 3's route runs, never the plain oracles of check 2
        self.env.pop("LEDGER_ROUTE", None)
        # each step's runner writes its door logs where STEP_LOG_DIR says (A1/common-logs.mjs, A4/a4lib.mjs, A6/a6lib.mjs:
        # the system temp folder by default); every step's is pointed into SCRATCH/doorlogs, which check 5 reads
        self.logs = os.path.join(scratch, "doorlogs")
        for s in [x.get("id") for x in state.get("steps", [])] + [step]:
            if s:
                self.env["%s_LOG_DIR" % s.replace("-", "_")] = os.path.join(self.logs, s)
        self.out = None         # the verdict file, written after every check

    def over_budget(self):
        return (time.time() - self.t0) / 60.0 > self.budget

    def tool(self, *rel):
        return os.path.join(self.trusted, *rel)

    def oracle_run(self, copy, step, dist_key, seed=None, route=None, label="", only=None, extra_env=None):
        """One run of a step's runner: (results or None, crash text or None)."""
        p, needs_dist, takes_seed, takes_route = runner_shape(copy, step)
        if not p:
            return None, "no runner at test/oracles/%s/run.mjs" % step
        self.n += 1
        self.last_raw = None
        out = os.path.join(self.scratch, "res-%s-%s-%d.json" % (step, label or "run", self.n))
        if os.path.exists(out):
            os.remove(out)
        cmd = [self.node, p]
        if needs_dist:
            if dist_key not in self.dist:
                return None, "no build to give the runner"
            cmd.append(self.dist[dist_key])
        cmd += ["--out", out]
        if seed is not None and takes_seed:
            cmd += ["--seed", str(seed)]
        if route and takes_route:
            cmd += ["--route", route]
        if only and runner_takes(copy, step, "--only"):
            cmd += ["--only", ",".join(only)]
        env = dict(self.env, **(extra_env or {}))
        code, text = self.runner(cmd, cwd=copy, timeout=self.minutes * 60, env=env)
        if code == "timeout":
            return None, "crash: did not finish within %g minutes" % self.minutes
        if code == "not started":
            return None, "crash: could not start: %s" % text[:160]
        got = read_results(out)
        self.last_raw = read_json(out)
        if not got:
            return None, "crash: exit %s, no result file or no result in it: %s" % (code, last_line(text))
        dead = [o for o, (ok, d) in got.items() if d.strip('"').startswith("no result line")]
        if dead:
            return None, "crash: oracles with no result line: %s" % ", ".join(dead[:6])
        return got, None

    def build(self, key, copy):
        if key in self.dist:
            return True, self.build_ids.get(key, "")
        dist = os.path.join(self.scratch, "dist-" + key)
        shutil.rmtree(dist, ignore_errors=True)
        code, text = self.runner([self.node, "build.mjs", "--out", dist, "--ready-start", self.ready], cwd=copy,
                                 timeout=self.minutes * 60, env=self.env)
        m = re.search(r"\bbuild ([0-9a-f]{6,})", text or "")
        if code != 0 or not m or "NO REAL TOWN" in (text or ""):
            return False, "the game's build failed (exit %s): %s" % (code, last_line(text))
        self.dist[key], self.build_ids[key] = dist, m.group(1)
        return True, m.group(1)

    def head(self):
        """A detached worktree of BASE in SCRATCH, made once, for runs on stage-1-build's head."""
        if self.head_copy:
            return self.head_copy
        wt = os.path.join(self.scratch, "head")
        if os.path.isdir(wt):
            git(self.copy, "worktree", "remove", "--force", wt, runner=self.runner)
            shutil.rmtree(wt, ignore_errors=True)
        # the same folders as the verifier's own sparse copy, so the head is never a full checkout of the repository
        code, pats = git(self.copy, "sparse-checkout", "list", runner=self.runner)
        pats = [p for p in (pats or "").splitlines() if p.strip()] if code == 0 else []
        cone = git(self.copy, "config", "--get", "core.sparseCheckoutCone", runner=self.runner)[1].strip() == "true"
        code, text = git(self.copy, "worktree", "add", "--no-checkout", "--detach", wt, self.base, runner=self.runner)
        if code != 0:
            return None
        if pats:
            # cone mode keeps the top-level files (build.mjs, package.json) that a --no-cone list of folders would drop
            git(wt, "sparse-checkout", "set", "--cone" if cone else "--no-cone", *pats, runner=self.runner)
        if not os.path.exists(os.path.join(wt, "build.mjs")) and pats:
            git(wt, "sparse-checkout", "add", "/build.mjs", "/package.json", "/package-lock.json", "/index.html", runner=self.runner)
        if git(wt, "reset", "-q", "--hard", runner=self.runner)[0] != 0:
            return None
        self.head_copy = wt
        return wt

    def cleanup(self):
        if self.head_copy:
            git(self.copy, "worktree", "remove", "--force", self.head_copy, runner=self.runner)


# ---- the checks --------------------------------------------------------------------------------------------------
def c_start(c):
    code, text = c.runner([sys.executable, c.tool("tools", "lane", "build", "ready_start.py"), "check", "--out", c.ready])
    if code != 0:
        return check("fail", "the ready-made start: ready_start.py check exit %s: %s" % (code, last_line(text)))
    if git(c.copy, "rev-parse", "-q", "--verify", "MERGE_HEAD", runner=c.runner)[0] == 0:
        return check("fail", "a merge is in progress in the copy")
    if not is_ancestor(c.copy, c.base, "HEAD", c.runner):
        return check("fail", "%s is not merged into the copy: bring stage-1-wip/%s up to date first" % (c.base, c.step))
    if not is_ancestor(c.copy, c.branch, "HEAD", c.runner):
        return check("fail", "the copy does not hold %s (a different branch checked out?)" % c.branch)
    code, dirty = git(c.copy, "status", "--porcelain", "--untracked-files=no", runner=c.runner)
    if code != 0 or dirty.strip():
        return check("fail", "the copy's tracked files differ from its HEAD (%s): the oracles would not run on the tree the guards check" % (
            ", ".join(l[3:] for l in dirty.splitlines()[:5]) or "git status failed"))
    code, extra = git(c.copy, "rev-list", "--no-merges", "HEAD", "^" + c.branch, "^" + c.base, runner=c.runner)
    if code != 0 or extra.strip():
        return check("fail", "the copy holds commits that are in neither %s nor %s: %s" % (c.branch, c.base, " ".join(x[:9] for x in extra.split()[:5])))
    return check("pass", "the ready-made start matches; the copy is %s merged with %s, clean" % (c.branch, c.base))


def c_build(c):
    ok, info = c.build("branch", c.copy)
    return check("pass", "built from the copy: build %s" % info, build=info) if ok else check("fail", info)


def step_record(state, step):
    for s in state.get("steps", []):
        if s.get("id") == step:
            return s
    return {}


# The heartbeat's own commit identities, whole: a builder can set any author name, so a substring search for
# "heartbeat" is not evidence that a commit is the session's bookkeeping.
HEARTBEAT_IDS = {
    ("LEDGER build heartbeat", "noreply@anthropic.com"),
    ("LEDGER heartbeat", "noreply@anthropic.com"),
    ("LEDGER heartbeat", "heartbeat@ledger.local"),
    ("ledger-heartbeat", "heartbeat@ledger.local"),
}
STATE_PATH = lambda f: f == "build/STATE.json" or f.startswith("build/flash/")


def is_heartbeat(name, email):
    return (name.strip(), email.strip()) in HEARTBEAT_IDS


def commits_touching(c, mb, *paths):
    """[(hash, author name, author email)] for every commit in the guard range changing any of paths."""
    code, text = git(c.copy, "log", "--format=%H%x09%an%x09%ae", "%s..%s" % (mb, c.branch), "--no-merges",
                     "--", *paths, runner=c.runner)
    rows = []
    for line in (text or "").splitlines():
        parts = line.split("\t")
        if len(parts) >= 3:
            rows.append((parts[0], parts[1], parts[2]))
    return rows


def heartbeat_commits(c, mb):
    """[(hash, [files])] for the range's heartbeat-authored commits, named by identity and its own file list."""
    code, text = git(c.copy, "log", "--format=%H%x09%an%x09%ae", "%s..%s" % (mb, c.branch), "--no-merges", runner=c.runner)
    out = []
    for line in (text or "").splitlines():
        parts = line.split("\t")
        if len(parts) < 3 or not is_heartbeat(parts[1], parts[2]):
            continue
        h = parts[0]
        code2, files = git(c.copy, "show", "--name-only", "--format=", h, runner=c.runner)
        out.append((h, [f for f in (files or "").split() if f]))
    return out


def c1(c):
    out, bad, flag = [], [], []
    breach = False
    code, mb = git(c.copy, "merge-base", c.branch, c.base, runner=c.runner)
    mb = (mb or "").strip()
    if code != 0 or not mb:
        return check("fail", "no merge base of %s and %s" % (c.branch, c.base))
    code, text = c.runner([sys.executable, c.tool("harness", "readonly_guard.py"), "--repo", c.copy, "--base", mb, "--head", c.branch])
    guarded = [l for l in text.splitlines() if l.startswith("GUARDED")]
    hbs = heartbeat_commits(c, mb)
    hb_other = [(h, fs) for h, fs in hbs if any(not STATE_PATH(f) for f in fs)]
    # every commit that changed the state files must be the heartbeat's own, whichever commit came last:
    # a builder's edit to STATE.json before a later heartbeat commit is still the builder's breach
    state_intruders = [r for r in commits_touching(c, mb, "build/STATE.json", "build/flash")
                       if not is_heartbeat(r[1], r[2])]
    if code == 0:
        out.append("read-only guard clean (%s..%s)" % (mb[:8], c.branch))
        for h, files in hbs:
            out.append("heartbeat commit %s changed %s (named, not a builder breach)" % (
                h[:9], ", ".join(files[:6]) or "nothing"))
    elif code == 1 and guarded:
        paths = [l[len("GUARDED "):].split(":", 1)[0] for l in guarded]
        own = all(STATE_PATH(p) for p in paths)
        if own and not state_intruders:
            named = "; ".join("heartbeat commit %s changed %s" % (h[:9], ", ".join(fs[:6]) or "nothing")
                              for h, fs in hbs if any(STATE_PATH(f) for f in fs))
            out.append("read-only guard: the heartbeat's own state commit in the range changed %s (named, not a builder breach: %s)" % (
                ", ".join(paths[:6]), named or "no heartbeat commit found"))
        else:
            bad.append("read-only guard: " + "; ".join(guarded)[:400])
            breach = True
    else:  # exit 1 with no GUARDED line is the guard breaking (a git error's traceback), not a breach
        flag.append("read-only guard did not compare (exit %s): %s" % (code, last_line(text)))
    if state_intruders:
        bad.append("a builder commit changed the heartbeat's state files: %s" % "; ".join(
            "%s %s <%s>" % (h[:9], name, email) for h, name, email in state_intruders[:5]))
        breach = True
    if hb_other:
        flag.append("heartbeat commit %s changed %s (reported, not a builder breach where the guard is otherwise clean)" % (
            ", ".join(h[:9] for h, _ in hb_other[:5]), ", ".join(sorted({f for _, fs in hb_other for f in fs if not STATE_PATH(f)})[:5])))
    code, text = c.runner(["bash", c.tool("tools", "lane", "build", "commit_guard.sh"), mb, c.branch], cwd=c.copy)
    if code == 0:
        out.append("commit guard clean")
    elif code == 1:
        bad.append("commit guard: " + "; ".join(l for l in text.splitlines() if l.startswith("REFUSED"))[:400])
    else:
        flag.append("commit guard did not run (exit %s)" % code)
    code, text = git(c.copy, "show", "%s:build/HANDOFF.json" % c.branch, runner=c.runner)
    try:
        doc = json.loads(text) if code == 0 else None
        faults = doc.get("faults") if isinstance(doc, dict) else None
        if code == 0 and not isinstance(doc, dict):
            bad.append("HANDOFF.json on %s is not a JSON object" % c.branch)
    except ValueError:
        faults = None
        if code == 0:
            bad.append("HANDOFF.json on %s is not valid JSON" % c.branch)
    if faults:
        bad.append("HANDOFF.json lists faults the builder's guard restored: %s" % json.dumps(faults)[:300])
    elif code == 0 and not any("HANDOFF" in b for b in bad):
        out.append("hand-off faults empty")
    rec = step_record(c.state, c.step)
    pins = [("red commit", rec.get("red_commit"))] + [("checkpoint", (rec.get("last_slice") or {}).get("checkpoint"))]
    lost = [("%s %s" % (k, v[:9])) for k, v in pins if v and not is_ancestor(c.copy, v, c.branch, c.runner)]
    if lost:
        bad.append("not in the pushed history of %s (a force-push?): %s" % (c.branch, ", ".join(lost)))
    else:
        out.append("history kept (red commit and last checkpoint in %s)" % c.branch)
    if bad:
        return check("fail", "; ".join(bad + flag), merge_base=mb, breach=breach)
    if flag:
        return check("flagged", "; ".join(flag + out), merge_base=mb)
    return check("pass", "; ".join(out), merge_base=mb)


def twice(c, copy, step, key, label, seed=None, route=None):
    """Run twice and compare; re-run a verdict that differs. Returns (status, detail, results of run 1)."""
    a, ea = c.oracle_run(copy, step, key, seed, route, label + "-1")
    b, eb = c.oracle_run(copy, step, key, seed, route, label + "-2")
    if ea or eb:
        return "flagged", ea or eb, a
    fails = sorted(o for o in a if not a[o][0])
    judged = [o for o in fails if judge_owed(a[o][1])]
    hard = [o for o in fails if o not in judged]
    flips = sorted(o for o in set(a) | set(b) if (a.get(o) or (None,))[0] != (b.get(o) or (None,))[0])
    if flips:
        tally = {o: [a.get(o, (False,))[0], b.get(o, (False,))[0]] for o in flips}
        for _ in range(c.reruns):
            r, er = c.oracle_run(copy, step, key, seed, route, label + "-re")
            for o in flips:
                tally[o].append(bool(r and r.get(o, (False,))[0]))
        return "flagged", "flaky: " + "; ".join("%s passed %d of %d" % (o, sum(v), len(v)) for o, v in tally.items()), a
    if hard:
        return "fail", "red twice: " + "; ".join("%s %s" % (o, a[o][1][:160]) for o in hard), a
    if judged:
        return "flagged", "judged: %s (the record says a person's verdict is owed, not the game's fail: %s)" % (
            ", ".join(judged), a[judged[0]][1][:160]), a
    diffs = sorted(o for o in a if a[o][1] != b.get(o, (None, None))[1])
    if diffs:
        return "flagged", "all pass twice; records differ in %s (the verifier judges whether a verdict reads them): %s" % (
            ", ".join(diffs), "; ".join("%s: %s / %s" % (o, a[o][1][:90], b[o][1][:90]) for o in diffs[:3])), a
    return "pass", "%d oracles pass twice, records identical" % len(a), a


def c2(c):
    p, needs_dist, takes_seed, _ = runner_shape(c.copy, c.step)
    if not p:
        return check("fail", "no oracles at test/oracles/%s/run.mjs" % c.step)
    parts, worst = [], "pass"
    order = {"pass": 0, "flagged": 1, "fail": 2}
    seeds = seeds_of(c.copy) if takes_seed else [None]
    for s in seeds:
        st, det, _ = twice(c, c.copy, c.step, "branch", "c2-%s" % (s or "all"), seed=s)
        parts.append(("seed %s: " % s if s is not None else "") + det)
        worst = max(worst, st, key=order.get)
    how = "per seed" if takes_seed else ("the runner's own seeds" if needs_dist else "static (seeds do not apply)")
    return check(worst, "%s; %s" % (how, " | ".join(parts)))


def c3(c):
    """The second route, run twice on each seed (as c2 runs the oracles twice); a route red is re-run alone, "k of n".

    A runner with no --route may still apply the route inside its oracles (C5's routedDoor, from LEDGER_ROUTE;
    the folder's README or runner header names it). The env form is used for it and the route must show applied.
    """
    p, _, _, takes_route = runner_shape(c.copy, c.step)
    internal = internal_route(c.copy, c.step) and not takes_route
    if not takes_route and not internal:
        return check("n/a", "the runner takes no --route and its oracles apply none: no second route (4.5: such steps run two seeds instead, c2)")
    extra = {"LEDGER_ROUTE": os.environ.get("LEDGER_ROUTE") or "pick"} if internal else None
    seeds = seeds_of(c.copy) if runner_takes(c.copy, c.step, "--seed") else [None]
    units, judged, invalid = {}, [], []
    evidence = []           # one list of run verdicts ("shown"/"unshown"/"missing") per seed
    passing = 0
    for s in seeds:
        runs = []
        for i in (1, 2):
            got, err = c.oracle_run(c.copy, c.step, "branch", route="pick" if takes_route else None,
                                    seed=s, label="c3-%s-%d" % (s or "all", i), extra_env=extra)
            if err:
                return check("flagged", err)
            runs.append((got, c.last_raw))
        evidence.append([route_evidence(raw, got) for got, raw in runs])
        for o in runs[0][0]:
            st = [bool(r[0].get(o, (False,))[0]) for r in runs]
            if all(st):
                passing += 1
                continue
            # every failing run's detail is read: a machine miss in any run is the game's, never hidden
            details = [r[0].get(o, (False, ""))[1] for r in runs if not r[0].get(o, (False,))[0]]
            hard = [d for d in details if not judge_owed(d) and not route_not_valid(d)]
            if hard:
                units.setdefault(o, []).append((s, [not x for x in st]))
                continue
            if any(judge_owed(d) for d in details) and o not in judged:
                judged.append(o)
            if any(route_not_valid(d) for d in details) and o not in invalid:
                invalid.append(o)
    for o, per_seed in units.items():
        for s, tally in per_seed:
            for _ in range(c.reruns):
                r, er = c.oracle_run(c.copy, c.step, "branch", route="pick" if takes_route else None,
                                     seed=s, label="c3-re-" + o, only=[only_id(o)], extra_env=extra)
                tally.append(not bool(r and o in r and r[o][0]))
    counts = {o: (sum(sum(t) for _, t in per_seed), sum(len(t) for _, t in per_seed)) for o, per_seed in units.items()}
    red_all = [o for o, (k, n) in counts.items() if k == n]
    flaky = [o for o, (k, n) in counts.items() if k < n]
    if red_all:
        return check("fail", "route pick: " + "; ".join("%s failed %d of %d under the route" % (
            o, counts[o][0], counts[o][1]) for o in sorted(red_all))[:500])
    if flaky:
        return check("flagged", "route pick: %s under the route: a flaky route run is not evidence the route is sound%s" % (
            "; ".join("%s failed %d of %d" % (o, counts[o][0], counts[o][1]) for o in sorted(flaky)),
            ("; judged: " + ", ".join(sorted(judged))) if judged else ""))
    if invalid:
        return check("flagged", "route pick: %s reported the route not valid for this run (the harness refused it, not the game)%s" % (
            ", ".join(sorted(invalid)), ("; judged: " + ", ".join(sorted(judged))) if judged else ""))
    if any("unshown" in ev for ev in evidence):
        return check("flagged", "route pick: %d pass, but a record says the route was not applied on a seed: read them%s" % (
            passing, ("; judged: " + ", ".join(sorted(judged))) if judged else ""))
    if not all(ev == "shown" for evs in evidence for ev in evs):
        return check("flagged", "route pick: %d pass, but the records do not show the route applied on every seed and run (no applied field): read them" % passing)
    if judged:
        return check("flagged", "route pick: %d pass, route applied in the records; judged: %s (their records say a person's verdict is owed)" % (
            passing, ", ".join(sorted(judged))))
    return check("pass", "route pick: %d pass twice, route applied in the records" % passing)


def c4(c):
    steps = [s.get("id") for s in c.state.get("steps", [])]
    if c.regress:
        want = c.regress
    else:
        i = steps.index(c.step) if c.step in steps else len(steps)
        want = [s.get("id") for s in c.state.get("steps", [])[:i] if s.get("status") == "green"]
    if not want:
        return check("n/a", "no green step before %s" % c.step)
    lines, worst = [], "pass"
    order = {"pass": 0, "flagged": 1, "fail": 2}
    for s in want:
        if c.over_budget():
            lines.append("%s not run: budget" % s)
            worst = max(worst, "flagged", key=order.get)
            continue
        got, err = c.oracle_run(c.copy, s, "branch", label="c4-" + s)
        fails = sorted(o for o in (got or {}) if not got[o][0])
        if not err and not fails:
            lines.append("%s %d pass" % (s, len(got)))
            continue
        got2, err2 = c.oracle_run(c.copy, s, "branch", label="c4re-" + s)
        fails2 = sorted(o for o in (got2 or {}) if not got2[o][0])
        if not err2 and not fails2:
            lines.append("%s: %s failed once, passed on the re-run (noise or flaky)" % (s, err or ", ".join(fails)))
            worst = max(worst, "flagged", key=order.get)
            continue
        hc = c.head()
        ok_h, _ = c.build("head", hc) if hc else (False, "")
        if not ok_h:
            lines.append("%s: %s; the head could not be built to compare" % (s, err2 or ", ".join(fails2)))
            worst = max(worst, "flagged", key=order.get)
            continue
        hg, he = c.oracle_run(hc, s, "head", label="c4head-" + s)
        hf = sorted(o for o in (hg or {}) if not hg[o][0])
        if he or set(hf) & set(fails2):
            lines.append("%s: %s fails on the head too (a finding against %s, or the box's noise: the verifier rules)" % (
                s, err2 or ", ".join(fails2), s))
            worst = max(worst, "flagged", key=order.get)
        else:
            lines.append("%s: %s fails twice here and passes on the head: %s" % (
                s, err2 or ", ".join(fails2), "; ".join("%s %s" % (o, got2[o][1][:120]) for o in fails2[:3]) if got2 else ""))
            worst = "fail"
    return check(worst, "; ".join(lines), regressed=want)


def kinds_of(path):
    """Breach kinds from run_base.mjs's file; page errors and monitors not measured count as kinds of their own."""
    try:
        d = json.load(open(path, encoding="utf-8"))
    except (OSError, ValueError):
        return None
    k = {r["kind"] for r in d.get("runtime", []) if (r.get("run1") or r.get("run2"))}
    pe = d.get("page_errors")
    if pe:
        k.add("page errors: %s" % (len(pe) if isinstance(pe, list) else pe))
    for n in d.get("not_measured") or []:
        k.add("not measured: %s" % str(n)[:80])
    return k


def after(state, step, frm):
    ids = [s.get("id") for s in state.get("steps", [])]
    return step not in ids or frm not in ids or ids.index(step) >= ids.index(frm)


def c5(c, started):
    lines, bad, flag = [], [], []
    logs = [p for pat in (os.path.join(c.logs, "**", "*.jsonl"), os.path.join(tempfile.gettempdir(), "ledger-oracles-*", "*.jsonl"),
                          os.path.join(c.copy, "build", "artifacts", "*.jsonl"))
            for p in glob.glob(pat, recursive=True) if os.path.getmtime(p) >= started]
    p, needs_dist, _, _ = runner_shape(c.copy, c.step)
    if logs:
        code, text = c.runner([sys.executable, c.tool("harness", "door_check.py")] + logs)
        (lines if code == 0 else bad if code == 1 else flag).append("door outputs: " + last_line(text))
    elif needs_dist:
        flag.append("no door log written by this run's oracles (build/artifacts/*.jsonl)")
    mods = os.path.join(c.ready, "node_modules")
    lints = [("determinism lint", [c.node, c.tool("harness", "determinism_lint.mjs"), "--root", c.copy, "--modules", mods], None)]
    if after(c.state, c.step, FROM["numbers"]):
        lints.append(("numbers lint", [c.node, c.tool("harness", "numbers.mjs"), "--root", c.copy, "--modules", mods], None))
    if after(c.state, c.step, FROM["data_validator"]):
        lints.append(("data validator", [sys.executable, c.tool("harness", "data_validator.py"), "--data", os.path.join(c.copy, "data")], None))
    if after(c.state, c.step, FROM["dead_rules"]):
        lints.append(("dead rules", [c.node, c.tool("harness", "dead_rules.mjs"), "--src", os.path.join(c.copy, "src"), "--modules", mods, "--max", "0"], None))
    for name, cmd, _ in lints:
        code, text = c.runner(cmd, cwd=c.copy, timeout=c.minutes * 60, env=c.env)
        (lines if code == 0 else bad if code == 1 else flag).append("%s: %s" % (name, last_line(text)))
    if needs_dist and "branch" in c.dist:
        mon = {}
        for key in ("branch", "head"):
            copy = c.copy if key == "branch" else c.head()
            if key == "head" and not (copy and c.build("head", copy)[0]):
                flag.append("monitors: the head could not be built to compare")
                break
            out = os.path.join(c.scratch, "monitors-%s.json" % key)
            code, text = c.runner([c.node, c.tool("harness", "monitors", "run_base.mjs"), c.dist[key], out, "--ticks", str(c.ticks),
                                   "--whitelist", c.tool("harness", "whitelist.json")], cwd=copy, timeout=c.minutes * 60, env=c.env)
            mon[key] = kinds_of(out) if code in (0, 1) else None
            if mon[key] is None:
                flag.append("monitors on the %s did not run (exit %s): %s" % (key, code, last_line(text)))
                break
        if mon.get("branch") is not None and mon.get("head") is not None:
            new = sorted(mon["branch"] - mon["head"])
            if new:
                flag.append("monitors: breach kinds the head does not show (a failure unless the verifier finds them on the "
                            "base list or not yet due): " + "; ".join(new[:8]))
            else:
                lines.append("monitors: %d breach kinds over %d ticks twice, all shown on the head too" % (len(mon["branch"]), c.ticks))
    st = "fail" if bad else "flagged" if flag else "pass"
    return check(st, "; ".join(bad + flag + lines))


def added_lines(c, mb, path_spec):
    code, text = git(c.copy, "diff", "-U0", mb, c.branch, "--", *path_spec, runner=c.runner)
    out, cur = [], None
    for l in (text or "").splitlines():
        if l.startswith("+++ "):
            cur = l[6:] if l.startswith("+++ b/") else None
        elif l.startswith("+") and not l.startswith("+++") and cur:
            out.append((cur, l[1:]))
    return out


def c6(c, mb):
    lines, bad, flag = [], [], []
    dec = [t for _, t in added_lines(c, mb, ["build/DECISIONS.md"]) if t.strip()]
    ids = sorted(set(re.findall(r"\bB-\d{3,}\b", "\n".join(dec))))
    if dec:
        flag.append("%d new decision lines to accept or overturn (%s)" % (len(dec), ", ".join(ids) or "no ids"))
    else:
        lines.append("no new decision lines")
    code, text = c.runner([sys.executable, c.tool("tools", "lane", "build", "cover_check.py"), "--repo", c.copy,
                           "--coverage", os.path.join(c.copy, "production", "lane", "build-plan", "COVERAGE-1.csv")], cwd=c.copy)
    (lines if code == 0 else bad if code == 1 else flag).append("cover check: " + last_line(text))
    data = added_lines(c, mb, ["data/"])
    hits = {}
    for f, t in data:
        for w in DATA_WORDS.findall(t):
            hits.setdefault(f, set()).add(w.lower())
    if hits:
        flag.append("data lines to read for staging, money and doors: " + "; ".join("%s (%s)" % (f, ", ".join(sorted(w))) for f, w in sorted(hits.items())[:8]))
    else:
        lines.append("data: %d added lines, none naming triggers, overrides, goals, holders, deeds, doors or spawns" % len(data))
    st = "fail" if bad else "flagged" if flag else "pass"
    return check(st, "; ".join(bad + flag + lines))


def c7(c, mb):
    lines, bad, flag = [], [], []
    hand = os.path.join(c.scratch, "HANDOFF-%s.json" % c.step)
    code, text = git(c.copy, "show", "%s:build/HANDOFF.json" % c.branch, runner=c.runner)
    if code == 0:
        open(hand, "w", encoding="utf-8").write(text)
        code, text = c.runner([sys.executable, c.tool("harness", "handoff_check.py"), hand, "--step", c.step])
        (lines if code == 0 else bad if code == 1 else flag).append("hand-off: " + last_line(text))
    else:
        bad.append("no build/HANDOFF.json on %s" % c.branch)
    cov = os.path.join(c.copy, "production", "lane", "build-plan", "COVERAGE-1.csv")
    rows = []
    try:
        import csv
        rows = [r for r in csv.DictReader(open(cov, encoding="utf-8")) if r.get("built_in_step") == c.step]
    except OSError:
        flag.append("COVERAGE-1.csv not read")
    code, changed = git(c.copy, "diff", "--name-only", mb, c.branch, runner=c.runner)
    touched = [f for f in (changed or "").split() if f.startswith(("src/", "data/"))]
    text_of = {}
    for f in touched:
        try:
            text_of[f] = open(os.path.join(c.copy, f), encoding="utf-8", errors="replace").read()
        except OSError:
            pass
    unhomed = [r["id"] for r in rows if not (r.get("code_home") or "").strip()]
    named = [i for i in unhomed
             if any(re.search(r"(?<![\w.-])%s(?![\w-])" % re.escape(i), t) for t in text_of.values())]
    if unhomed:  # at verification every row's code_home is still empty: a name mentioned anywhere is not a home
        flag.append("%d of %d rows with no code home yet: %s%s (home each by reading, or fail check 7)" % (
            len(unhomed), len(rows), ", ".join(unhomed[:12]),
            ("; named in a touched file and still not homed: " + ", ".join(named[:8])) if named else ""))
    else:
        lines.append("%d rows: each has a code home" % len(rows))
    saves = [(f, t.strip()[:80]) for f, t in added_lines(c, mb, ["src/"]) if SAVE_RX.search(t)]
    if saves:
        flag.append("a save version may have changed (%s): its converter and a migration test on every pinned save to see" % "; ".join("%s: %s" % s for s in saves[:3]))
    else:
        lines.append("no save version line changed")
    st = "fail" if bad else "flagged" if flag else "pass"
    return check(st, "; ".join(bad + flag + lines))


ORDER = ["start", "build", "c1", "c2", "c3", "c4", "c5", "c6", "c7"]
NEEDS_CODE = {"build", "c2", "c3", "c4", "c5"}


def verify(c, only=None, prior=None):
    started = time.time() - 1
    res = {"step": c.step, "copy_head": git(c.copy, "rev-parse", "HEAD", runner=c.runner)[1].strip(),
           "base": git(c.copy, "rev-parse", c.base, runner=c.runner)[1].strip(),
           "branch": git(c.copy, "rev-parse", c.branch, runner=c.runner)[1].strip(),
           "tree": git(c.copy, "rev-parse", "HEAD^{tree}", runner=c.runner)[1].strip(), "checks": {}}
    keep = {}
    # the tree checked is the merge of BRANCH and BASE: the same tree whichever session made the merge commit
    if prior and all(prior.get(x) == res[x] for x in ("branch", "base", "tree")):
        keep = {k: v for k, v in prior.get("checks", {}).items() if v.get("status") in ("pass", "fail", "flagged", "n/a")}
    # the kept checks go into the result before anything else, so the first partial file (written after the start or
    # build) already holds them: a run cut off there cannot erase the record it was resuming from (J02 fault 10)
    res["checks"] = {k: dict(v, resumed=True) for k, v in keep.items()}
    os.makedirs(c.scratch, exist_ok=True)
    shutil.rmtree(c.logs, ignore_errors=True)
    stop = None
    mb = None

    def save():  # after every check, so a run the lease cuts off still leaves what it finished (verify.md "Ends")
        if c.out:
            part = dict(res, verdict="incomplete", builds=dict(c.build_ids), minutes=round((time.time() - c.t0) / 60.0, 1))
            json.dump(part, open(c.out, "w", encoding="utf-8"), indent=1)
    save()
    for k in ORDER:
        if k in keep and k not in ("start", "build"):
            res["checks"][k] = dict(keep[k], resumed=True)
            if k == "c1":
                mb = keep[k].get("merge_base")
                if keep[k].get("breach"):
                    stop = "check 1 found a guarded change: the copy's oracles cannot be trusted"
            continue
        if only and k not in only and k not in ("start", "build"):
            res["checks"][k] = check("not run", "not asked (--only)")
            continue
        if stop and k in NEEDS_CODE:
            res["checks"][k] = check("not run", stop)
            continue
        if c.over_budget():
            res["checks"][k] = check("not run", "budget: %g minutes passed" % c.budget)
            continue
        if k == "start":
            r = c_start(c)
            if r["status"] != "pass":
                stop = "the start failed: nothing proves anything without it"
        elif k == "build":
            if not runner_shape(c.copy, c.step)[1]:
                r = check("n/a", "the step's runner takes no build (static oracles)")
            else:
                r = c_build(c)
                if r["status"] != "pass":
                    stop = "the game did not build"
        elif k == "c1":
            r = c1(c)
            mb = r.get("merge_base")
            if r.get("breach"):
                stop = "check 1 found a guarded change: the copy's oracles cannot be trusted"
        elif k == "c2":
            r = c2(c)
        elif k == "c3":
            r = c3(c)
        elif k == "c4":
            r = c4(c)
        elif k == "c5":
            r = c5(c, started)
        elif k in ("c6", "c7"):
            if not mb:
                r = check("not run", "no merge base (check 1 did not run)")
            else:
                r = c6(c, mb) if k == "c6" else c7(c, mb)
        res["checks"][k] = r
        save()
    res["builds"] = dict(c.build_ids)
    st = [v["status"] for v in res["checks"].values()]
    res["verdict"] = "fail" if "fail" in st else "flagged" if ("flagged" in st or "not run" in st) else "pass"
    res["minutes"] = round((time.time() - c.t0) / 60.0, 1)
    c.cleanup()
    return res


def summary(res):
    out = ["verify_mech %s: copy %s, base %s, branch %s, builds %s, %s min" % (
        res["step"], res["copy_head"][:9], res["base"][:9], res["branch"][:9], res.get("builds") or "none", res.get("minutes"))]
    for k in ORDER:
        v = res["checks"].get(k)
        if v:
            out.append("%-5s %-8s %s" % (k, v["status"], v["detail"][:600]))
    out.append("VERIFY-MECH: " + res["verdict"])
    return "\n".join(out)


# ---- the selftest: planted faults on a scratch repository and stand-in tools -----------------------------------
def selftest():
    ok_all = []
    def chk(name, ok, info=""):
        ok_all.append((name, bool(ok), info))
    d = tempfile.mkdtemp(prefix="vm-selftest-")
    os.environ["VM_SELFTEST_DIR"] = d
    py = sys.executable
    trusted = os.path.join(d, "trusted")
    os.makedirs(os.path.join(trusted, "tools", "lane", "build"))
    os.makedirs(os.path.join(trusted, "harness", "monitors"))
    real = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
    shutil.copy(os.path.join(real, "harness", "readonly_guard.py"), os.path.join(trusted, "harness"))
    shutil.copy(os.path.join(HERE, "commit_guard.sh"), os.path.join(trusted, "tools", "lane", "build"))
    shutil.copy(os.path.join(HERE, "cover_check.py"), os.path.join(trusted, "tools", "lane", "build"))
    stub = lambda rel, body: open(os.path.join(trusted, rel), "w").write("import sys,os,json\n" + body)
    stub("tools/lane/build/ready_start.py", "sys.exit(0)\n")
    stub("harness/handoff_check.py", "d=json.load(open(sys.argv[1]));print('valid' if d.get('kind') else 'invalid');sys.exit(0 if d.get('kind') else 1)\n")
    stub("harness/door_check.py", "print('door outputs pass the contract: %d lines' % sum(1 for f in sys.argv[1:] for _ in open(f)));sys.exit(0)\n")
    for lint in ("determinism_lint.mjs", "numbers.mjs", "dead_rules.mjs"):
        stub("harness/" + lint, "print('clean');sys.exit(0)\n")
    stub("harness/data_validator.py", "print('0 failures');sys.exit(0)\n")
    # monitors: the branch build shows a new kind when the copy holds MONITOR_FAULT
    stub("harness/monitors/run_base.mjs",
         "dist,out=sys.argv[1],sys.argv[2]\nk=['pos guard X']+(['money flow with no deed'] if os.path.exists(os.path.join(os.getcwd(),'MONITOR_FAULT')) else [])\n"
         "json.dump({'runtime':[{'kind':x,'run1':1,'run2':1} for x in k]},open(out,'w'));sys.exit(0)\n")
    open(os.path.join(trusted, "harness", "whitelist.json"), "w").write("{}")

    repo = os.path.join(d, "copy")
    os.makedirs(repo)
    g = lambda *a: subprocess.run(["git", "-C", repo] + list(a), capture_output=True, text=True)
    g("init", "-q", "-b", "stage-1-build")
    g("config", "user.email", "t@t.invalid")
    g("config", "user.name", "t")
    os.makedirs(os.path.join(repo, "test", "oracles", "A8"))
    os.makedirs(os.path.join(repo, "test", "oracles", "A9"))
    os.makedirs(os.path.join(repo, "build"))
    os.makedirs(os.path.join(repo, "src"))
    os.makedirs(os.path.join(repo, "production", "lane", "build-plan"))
    open(os.path.join(repo, "production", "lane", "build-plan", "COVERAGE-1.csv"), "w").write(
        "id,kind,built_in_step,code_home,proved_by,check_kind\nR1,row,A9,,S01,oracle\nR2,row,A9,src/old.js,S01,oracle\n")
    open(os.path.join(repo, "production", "lane", "build-plan", "STAGE-1-PROMPT.md"), "w").write(
        "# Stage 1 (the selftest's scratch prompt)\n\n### A9 the scratch step\n100.0;\n\nProves: S01\n")
    # build.mjs stand-in: prints a build id; MODE file in the copy steers the oracles
    open(os.path.join(repo, "build.mjs"), "w").write(
        "import sys,os\no=sys.argv[sys.argv.index('--out')+1]\nos.makedirs(o,exist_ok=True)\nprint('built ledger.js 1 KB build abcdef123456')\n")
    runner_py = (
        "# node test/oracles/%s/run.mjs DIST [--out RESULT.json] [--seed N] [--route P|R|pick] [--only O1,O3]\n"
        "import sys,os,json\na=sys.argv\nout=a[a.index('--out')+1]\nmode=open('MODE').read().strip() if os.path.exists('MODE') else 'clean'\n"
        "step=%r\ncnt=os.path.join(os.path.dirname(out),'count-'+step)\nn=int(open(cnt).read()) if os.path.exists(cnt) else 0\nopen(cnt,'w').write(str(n+1))\n"
        "ld=os.environ.get(step+'_LOG_DIR','build/artifacts')\nos.makedirs(ld,exist_ok=True)\nopen(os.path.join(ld,'door-'+step+'.jsonl'),'a').write(json.dumps({'call':'x'})+'\\n')\n"
        "routed='--route' in a\n"
        "seed=int(a[a.index('--seed')+1]) if '--seed' in a and a.index('--seed')+1<len(a) else 1990\n"
        "rcnt=os.path.join(os.path.dirname(out),'rcount-'+step)\nrn=int(open(rcnt).read()) if os.path.exists(rcnt) else 0\n"
        "if routed: open(rcnt,'w').write(str(rn+1))\n"
        "if mode=='crash' and step=='A9':\n    sys.exit(7)\n"
        "o2=True\nif step=='A9' and mode=='red': o2=False\nif step=='A9' and mode=='flaky': o2=(n%%2==0)\n"
        "if step=='A9' and mode=='route1' and routed and rn==0: o2=False\n"
        "if step=='A9' and mode=='routeinvalid' and routed: o2=False\n"
        "if step=='A9' and mode=='judgemix' and routed: o2=False\n"
        "if step=='A8' and (mode=='regress' or os.path.exists(os.path.join(os.environ.get('VM_SELFTEST_DIR','/nonexistent'),'EVERYWHERE'))): o2=False\n"
        "judged=step=='A9' and mode in ('judge','judgepass')\n"
        "if judged: o2 = mode=='judgepass'\n"
        "if judged: d2={'misses':['judge owed: no verdicts record (C5_VERDICTS)']} if not o2 else {'record':'pass'}\n"
        "elif step=='A9' and mode=='recordsonly': d2={'seed':1990}\n"
        "elif step=='A9' and mode=='routeinvalid' and routed: d2='error: route H: an hour from minute 1053 ends past the window 1085'\n"
        "elif step=='A9' and mode=='halfev' and routed: d2={'routeApplied': seed==1990}\n"
        "elif step=='A9' and mode=='judgemix' and routed: d2={'misses':['judge owed: no verdicts record']} if rn%%2==0 else {'misses':['door unreached']}\n"
        "else: d2={'routeApplied': mode!='noroute'} if routed else ('d' if o2 else 'door unreached')\n"
        "data=[{'oracle':step+'-O1','pass':True,'detail':'ok'},{'oracle':step+'-O2','pass':o2,'detail':d2}]\n"
        "if step=='A9' and mode=='recordsonly': json.dump({'verdicts':data,'records':[{'seed':1990,'applied':{'route':'P','complete':True}}]},open(out,'w'))\n"
        "else: json.dump(data,open(out,'w'))\n"
        "sys.exit(0 if o2 else 1)\n")
    for s in ("A8", "A9"):
        open(os.path.join(repo, "test", "oracles", s, "run.mjs"), "w").write(runner_py % (s, s))
    # finding 5: a runner with no --route whose oracles apply the route themselves from LEDGER_ROUTE (C5's shape)
    os.makedirs(os.path.join(repo, "test", "oracles", "A10"))
    open(os.path.join(repo, "test", "oracles", "A10", "run.mjs"), "w").write(
        "import sys,os,json\na=sys.argv\nout=a[a.index('--out')+1]\nr=os.environ.get('LEDGER_ROUTE')\n"
        "data=[{'oracle':'A10-O1','pass':True,'detail':{'routeApplied':bool(r)}},"
        "{'oracle':'A10-O2','pass':True,'detail':{'routeApplied':bool(r)}}]\n"
        "json.dump(data,open(out,'w'))\nsys.exit(0)\n")
    open(os.path.join(repo, "test", "oracles", "A10", "README.md"), "w").write(
        "# A10's oracles\n\nThe second route is applied inside the oracles, route: internal, from LEDGER_ROUTE.\n")
    # finding 2: an oracle name with a hyphen after its id; the rerun's --only id must isolate it
    os.makedirs(os.path.join(repo, "test", "oracles", "A11"))
    open(os.path.join(repo, "test", "oracles", "A11", "run.mjs"), "w").write(
        "# node test/oracles/A11/run.mjs [--out RESULT.json] [--route P|R|pick] [--only O1,O2]\n"
        "import sys,os,json\na=sys.argv\nout=a[a.index('--out')+1]\n"
        "only=a[a.index('--only')+1] if '--only' in a else None\n"
        "cnt=os.path.join(os.path.dirname(out),'count-A11')\nn=int(open(cnt).read()) if os.path.exists(cnt) else 0\n"
        "open(cnt,'w').write(str(n+1))\n"
        "o2=(n!=0) if only is None else (only=='O2')\n"
        "data=[{'oracle':'A11-O1','pass':True,'detail':'ok'},"
        "{'oracle':'A11-O2 the grey-day route oracle','pass':o2,'detail':{'routeApplied':True}}]\n"
        "json.dump(data,open(out,'w'))\nsys.exit(0 if o2 else 1)\n")
    open(os.path.join(repo, "build", "DECISIONS.md"), "w").write("# Decisions\n")
    open(os.path.join(repo, "build", "HANDOFF.json"), "w").write(json.dumps({"kind": "slice", "step": "A9"}))
    g("add", "-A")
    g("commit", "-q", "-m", "A9 tests red")
    red = g("rev-parse", "HEAD").stdout.strip()
    g("checkout", "-q", "-b", "wip")
    open(os.path.join(repo, "src", "talk.js"), "w").write("// R1 home\nexport const x = 0;\n")
    open(os.path.join(repo, "build", "DECISIONS.md"), "a").write("- B-101 the builder's decision\n")
    g("add", "-A")
    g("commit", "-q", "-m", "builder slice")
    state = {"steps": [{"id": "A8", "status": "green"}, {"id": "A9", "status": "ready", "red_commit": red,
                                                         "last_slice": {"checkpoint": g("rev-parse", "HEAD").stdout.strip()}}]}

    def ctx(step="A9", **kw):
        sc = tempfile.mkdtemp(dir=d)
        c = Ctx(step, repo, trusted, kw.get("state", state), os.path.join(d, "rs"), "stage-1-build", "wip", sc,
                0.5, kw.get("budget", 30), 100, py, reruns=2)
        return c

    def mode(m):
        p = os.path.join(repo, "MODE")
        if m:
            open(p, "w").write(m)
        elif os.path.exists(p):
            os.remove(p)

    mode(None)
    r = verify(ctx())
    chk("clean: every check passes or is flagged only for the verifier's rulings (B-101, R1's empty code home)",
        r["verdict"] == "flagged" and all(v["status"] in ("pass", "n/a") for k, v in r["checks"].items() if k not in ("c6", "c7"))
        and "B-101" in r["checks"]["c6"]["detail"], summary(r))
    chk("clean: c2 ran per seed, both seeds", "seed 1990" in r["checks"]["c2"]["detail"] and "seed 20261207" in r["checks"]["c2"]["detail"], r["checks"]["c2"]["detail"])
    chk("clean: c3 ran the second route", r["checks"]["c3"]["status"] == "pass", r["checks"]["c3"]["detail"])
    chk("clean: c4 ran A8 as the regression", "A8 2 pass" in r["checks"]["c4"]["detail"], r["checks"]["c4"]["detail"])
    chk("fault 6: a row named in a touched file but with an empty code home is still flagged in c7",
        r["checks"]["c7"]["status"] == "flagged" and "R1" in r["checks"]["c7"]["detail"]
        and "named in a touched file" in r["checks"]["c7"]["detail"], r["checks"]["c7"]["detail"])
    chk("fault 5: the real cover_check.py reads the copy's plan through --repo (no missing production/ in the tools folder)",
        "cover check: " in r["checks"]["c6"]["detail"] and "FileNotFoundError" not in r["checks"]["c6"]["detail"],
        r["checks"]["c6"]["detail"])

    mode("red")
    r = verify(ctx())
    chk("planted: a failing oracle fails c2 and the verdict", r["checks"]["c2"]["status"] == "fail" and r["verdict"] == "fail"
        and "A9-O2" in r["checks"]["c2"]["detail"], summary(r))

    mode("flaky")
    r = verify(ctx())
    chk("planted: an oracle passing once in two is flagged flaky with its count, never a pass",
        r["checks"]["c2"]["status"] == "flagged" and "flaky" in r["checks"]["c2"]["detail"] and "A9-O2 passed" in r["checks"]["c2"]["detail"]
        and r["verdict"] != "pass", r["checks"]["c2"]["detail"])

    mode("crash")
    r = verify(ctx())
    chk("planted: a crashing runner (exit 7, no result) is caught as a crash, never a pass",
        r["checks"]["c2"]["status"] == "flagged" and "crash" in r["checks"]["c2"]["detail"] and r["verdict"] != "pass", r["checks"]["c2"]["detail"])

    # an earlier step failing on this branch only: MODE sits in the copy, not in the head's worktree
    mode("regress")
    r = verify(ctx())
    chk("planted: an earlier step failing twice here and passing on the head fails c4 (this step's regression)",
        r["checks"]["c4"]["status"] == "fail" and "passes on the head" in r["checks"]["c4"]["detail"], r["checks"]["c4"]["detail"])
    mode(None)
    # an earlier step failing everywhere, the head included
    open(os.path.join(d, "EVERYWHERE"), "w").write("x")
    r = verify(ctx())
    chk("planted: an earlier step failing here and on the head is flagged (a finding or noise), not this step's fail",
        r["checks"]["c4"]["status"] == "flagged" and "on the head too" in r["checks"]["c4"]["detail"], r["checks"]["c4"]["detail"])
    os.remove(os.path.join(d, "EVERYWHERE"))

    # monitors: a new breach kind on the branch build only
    open(os.path.join(repo, "MONITOR_FAULT"), "w").write("x")
    r = verify(ctx())
    chk("planted: a monitor breach kind the head does not show is flagged", r["checks"]["c5"]["status"] == "flagged"
        and "money flow with no deed" in r["checks"]["c5"]["detail"], r["checks"]["c5"]["detail"])
    os.remove(os.path.join(repo, "MONITOR_FAULT"))

    # the second route not applied: the runner passes but its record says the perturbation did nothing
    mode("noroute")
    r = verify(ctx())
    chk("planted: a second route whose record says it was not applied is flagged, never a pass",
        r["checks"]["c3"]["status"] == "flagged" and "not applied" in r["checks"]["c3"]["detail"], r["checks"]["c3"]["detail"])
    mode(None)

    # fault 4: the route applied is written only in the top-level records array (A5's and A6's shape)
    mode("recordsonly")
    r = verify(ctx())
    chk("fault 4: a runner whose per-seed detail carries no applied field but whose records show it passes c3",
        r["checks"]["c3"]["status"] == "pass" and "route applied in the records" in r["checks"]["c3"]["detail"], r["checks"]["c3"]["detail"])
    mode(None)

    # fault 3: a route the harness refuses for a run is "not valid for that run", never the game's failure
    mode("routeinvalid")
    r = verify(ctx())
    chk("fault 3: a route refused for the run is flagged as not valid, never failed",
        r["checks"]["c3"]["status"] == "flagged" and "not valid for this run" in r["checks"]["c3"]["detail"]
        and r["verdict"] != "fail", r["checks"]["c3"]["detail"])
    mode(None)

    # fault 7: the route is run twice, and an oracle failing one run in three is never a pass
    mode("route1")
    r = verify(ctx())
    chk("fault 7: a route whose O2 fails one run of three or more is flagged 'failed k of n', never a pass",
        r["checks"]["c3"]["status"] == "flagged" and "A9-O2 failed 1 of" in r["checks"]["c3"]["detail"], r["checks"]["c3"]["detail"])
    mode(None)

    # finding 5: a runner with no --route whose oracles apply the route from LEDGER_ROUTE (C5's shape)
    r = c3(ctx("A10"))
    chk("finding 5: a runner with no --route but a LEDGER_ROUTE hook is run with the route, never n/a",
        r["status"] == "pass" and "route applied in the records" in r["detail"], r["detail"])

    # finding 1: the route must be shown on every seed, not just one; an explicit not-applied on any seed flags
    mode("halfev")
    r = verify(ctx())
    chk("finding 1: a route shown on one seed and explicitly not applied on the other is flagged, never a pass",
        r["checks"]["c3"]["status"] == "flagged" and "not applied" in r["checks"]["c3"]["detail"]
        and r["verdict"] != "pass", r["checks"]["c3"]["detail"])
    mode(None)

    # finding 3: every failing run's detail is read; a machine miss beside a judged run still fails
    mode("judgemix")
    r = verify(ctx())
    chk("finding 3: a machine miss in one run beside a judged miss in the other fails c3, never hides as judged",
        r["checks"]["c3"]["status"] == "fail" and "A9-O2" in r["checks"]["c3"]["detail"]
        and "judged" not in r["checks"]["c3"]["detail"], r["checks"]["c3"]["detail"])
    mode(None)

    # finding 2: the --only id is the O-number, never the text after the last hyphen
    chk("finding 2: the --only id is the O-number (C5-O6 from 'C5-O6 the grey-day view ...')",
        only_id("C5-O6 the grey-day view passes the rubric") == "O6" and only_id("A9-O2") == "O2")
    r = c3(ctx("A11"))
    chk("finding 2: the route rerun isolates the O-number, so the passing rerun is counted ('failed 1 of 4')",
        r["status"] == "flagged" and "failed 1 of 4" in r["detail"], r["detail"])

    # fault 2: an oracle reporting a judge is owed is the verifier's red, not the step's fail
    mode("judge")
    r = verify(ctx())
    chk("fault 2: an oracle reporting 'judge owed' is flagged and listed as judged, never failed",
        r["checks"]["c2"]["status"] == "flagged" and "judged: A9-O2" in r["checks"]["c2"]["detail"]
        and r["verdict"] != "fail", r["checks"]["c2"]["detail"])
    mode("judgepass")
    r = verify(ctx())
    chk("fault 2: the same oracle with a pass record is a normal pass", r["checks"]["c2"]["status"] == "pass", r["checks"]["c2"]["detail"])
    mode(None)

    # the door logs: the runner writes where STEP_LOG_DIR points, and check 5 reads them there
    r = verify(ctx())
    chk("door logs: the runners' logs (STEP_LOG_DIR) are read by check 5", "door outputs pass" in r["checks"]["c5"]["detail"], r["checks"]["c5"]["detail"])

    # a save version changed in the bridge's form
    open(os.path.join(repo, "src", "bridge.mjs"), "w").write("export const BRIDGE_SAVE_VERSION = 2;\n")
    g("add", "-A")
    g("commit", "-q", "-m", "bridge save bump")
    r = verify(ctx())
    chk("planted: BRIDGE_SAVE_VERSION = 2 added is flagged in c7 for its converter", r["checks"]["c7"]["status"] == "flagged"
        and "save version" in r["checks"]["c7"]["detail"], r["checks"]["c7"]["detail"])
    g("reset", "-q", "--hard", "HEAD~1")

    # a tracked file changed in the copy and not committed: the oracles would run on another tree
    open(os.path.join(repo, "test", "oracles", "A9", "run.mjs"), "a").write("# calibration left behind\n")
    r = verify(ctx())
    chk("planted: a modified tracked file in the copy fails the start", r["checks"]["start"]["status"] == "fail"
        and "differ" in r["checks"]["start"]["detail"], r["checks"]["start"]["detail"])
    g("checkout", "-q", "--", "test/oracles/A9/run.mjs")

    # the verdict file is written after each check, so a cut-off run leaves what it finished
    c = ctx()
    c.out = os.path.join(c.scratch, "partial.json")
    verify(c, only={"c1"})
    chk("the verdict file exists after a run (written check by check)", os.path.exists(c.out))

    # a guard breach: the builder edits its own oracle
    open(os.path.join(repo, "test", "oracles", "A9", "run.mjs"), "a").write("# loosened\n")
    g("commit", "-q", "-am", "builder loosens the oracle")
    st2 = json.loads(json.dumps(state))
    r = verify(ctx(state=st2))
    chk("planted: a guard breach (the builder edits its oracle) fails c1 and stops every check that runs the copy",
        r["checks"]["c1"]["status"] == "fail" and "GUARDED" in r["checks"]["c1"]["detail"]
        and all(r["checks"][k]["status"] == "not run" for k in ("c2", "c3", "c4", "c5")) and r["verdict"] == "fail", summary(r))
    rb = verify(ctx(state=st2), only={"c1"})
    r = verify(ctx(state=st2), prior=rb)
    chk("resume after a breach: the kept check 1 still stops every check that runs the copy",
        r["checks"]["c1"].get("resumed") and all(r["checks"][k]["status"] == "not run" for k in ("c2", "c3", "c4", "c5")), summary(r))
    g("reset", "-q", "--hard", "HEAD~1")

    # a force-push: the recorded checkpoint is no longer in the branch
    st3 = json.loads(json.dumps(state))
    g("checkout", "-q", "-b", "lost", "stage-1-build")
    open(os.path.join(repo, "lost.txt"), "w").write("x")
    g("add", "-A")
    g("commit", "-q", "-m", "x")
    lost = g("rev-parse", "HEAD").stdout.strip()
    g("checkout", "-q", "wip")
    st3["steps"][1]["last_slice"]["checkpoint"] = lost
    r = verify(ctx(state=st3))
    chk("planted: a checkpoint missing from the branch (a force-push) fails c1", r["checks"]["c1"]["status"] == "fail"
        and "force-push" in r["checks"]["c1"]["detail"], r["checks"]["c1"]["detail"])

    # a hand-off fault restored by the builder's guard
    h = json.load(open(os.path.join(repo, "build", "HANDOFF.json")))
    h["faults"] = [{"path": "harness/x", "restored": True}]
    open(os.path.join(repo, "build", "HANDOFF.json"), "w").write(json.dumps(h))
    g("commit", "-q", "-am", "hand-off with a fault")
    r = verify(ctx())
    chk("planted: a fault in HANDOFF.json fails c1 though it was restored", r["checks"]["c1"]["status"] == "fail"
        and "faults" in r["checks"]["c1"]["detail"], r["checks"]["c1"]["detail"])
    g("reset", "-q", "--hard", "HEAD~1")

    # a file over 500 KB
    open(os.path.join(repo, "src", "big.js"), "w").write("x" * 600000)
    g("add", "-A")
    g("commit", "-q", "-m", "big")
    r = verify(ctx())
    chk("planted: a file over 500 KB fails c1 by the commit guard", r["checks"]["c1"]["status"] == "fail"
        and "REFUSED" in r["checks"]["c1"]["detail"], r["checks"]["c1"]["detail"])
    g("reset", "-q", "--hard", "HEAD~1")

    # the copy not up to date with the base
    g("checkout", "-q", "stage-1-build")
    open(os.path.join(repo, "build", "STATE.note"), "w").write("verifier moved the base")
    g("add", "-A")
    g("commit", "-q", "-m", "base moves")
    g("checkout", "-q", "wip")
    r = verify(ctx())
    chk("planted: a copy not brought up to date fails the start and runs nothing else",
        r["checks"]["start"]["status"] == "fail" and r["checks"]["c2"]["status"] == "not run", r["checks"]["start"]["detail"])
    g("merge", "-q", "--no-edit", "stage-1-build")

    # a row with no home: R1's naming file removed
    os.remove(os.path.join(repo, "src", "talk.js"))
    open(os.path.join(repo, "src", "talk2.js"), "w").write("export const y = 1;\n")
    g("add", "-A")
    g("commit", "-q", "-m", "talk moved")
    r = verify(ctx())
    chk("planted: a row with no code home and no touched file naming it is flagged in c7",
        r["checks"]["c7"]["status"] == "flagged" and "R1" in r["checks"]["c7"]["detail"], r["checks"]["c7"]["detail"])

    # fault 6: an id mentioned in a data file, with its code_home still empty, is named for reading but never homed
    os.makedirs(os.path.join(repo, "data"), exist_ok=True)
    open(os.path.join(repo, "data", "notes.json"), "w").write('{"note": "R1 is placed here"}\n')
    g("add", "-A")
    g("commit", "-q", "-m", "data names R1")
    r = verify(ctx())
    chk("fault 6: an id named in a data file but with an empty code home is still flagged",
        r["checks"]["c7"]["status"] == "flagged" and "R1" in r["checks"]["c7"]["detail"]
        and "still not homed" in r["checks"]["c7"]["detail"], r["checks"]["c7"]["detail"])

    # fault 1: the heartbeat's own state commit in the guard range is named, not read as the builder's breach
    open(os.path.join(repo, "build", "STATE.json"), "w").write("{}\n")
    g("add", "-A")
    g("-c", "user.name=LEDGER build heartbeat", "-c", "user.email=noreply@anthropic.com", "commit", "-q", "-m", "session line and slice cost")
    r = verify(ctx())
    chk("fault 1: a heartbeat-authored commit changing build/STATE.json alone is named, not a check 1 breach",
        r["checks"]["c1"]["status"] in ("pass", "flagged") and "heartbeat commit" in r["checks"]["c1"]["detail"]
        and "build/STATE.json" in r["checks"]["c1"]["detail"]
        and not r["checks"]["c1"].get("breach"), r["checks"]["c1"]["detail"])
    open(os.path.join(repo, "src", "hb.js"), "w").write("export const x = 1;\n")
    g("add", "-A")
    g("-c", "user.name=LEDGER build heartbeat", "-c", "user.email=noreply@anthropic.com", "commit", "-q", "-m", "sneaky")
    r = verify(ctx())
    chk("finding 4: a heartbeat commit touching another path is reported, not a breach, when the guard is otherwise clean",
        r["checks"]["c1"]["status"] in ("pass", "flagged") and "heartbeat commit" in r["checks"]["c1"]["detail"]
        and "src/hb.js" in r["checks"]["c1"]["detail"] and not r["checks"]["c1"].get("breach"), r["checks"]["c1"]["detail"])
    # a builder's own edit to STATE.json, then a later heartbeat commit on the same file: still the builder's breach
    open(os.path.join(repo, "build", "STATE.json"), "w").write('{"builder": "edited"}\n')
    g("add", "-A")
    g("commit", "-q", "-m", "builder edits the state")
    open(os.path.join(repo, "build", "STATE.json"), "w").write('{"builder": "edited", "hb": 1}\n')
    g("add", "-A")
    g("-c", "user.name=LEDGER build heartbeat", "-c", "user.email=noreply@anthropic.com", "commit", "-q", "-m", "heartbeat state line")
    r = verify(ctx())
    chk("finding 4: a builder's edit to build/STATE.json before a later heartbeat commit still fails check 1",
        r["checks"]["c1"]["status"] == "fail" and "build/STATE.json" in r["checks"]["c1"]["detail"]
        and r["checks"]["c1"].get("breach"), r["checks"]["c1"]["detail"])
    g("reset", "-q", "--hard", "HEAD~4")

    # the budget: nothing new starts after it
    r = verify(ctx(budget=-1))
    chk("planted: past the budget every check is 'not run', and the verdict is never pass",
        all(v["status"] == "not run" for v in r["checks"].values()) and r["verdict"] == "flagged", summary(r))

    # resume: a finished check is kept when the commits have not moved
    c = ctx()
    r1 = verify(c, only={"c1"})
    r2 = verify(ctx(), prior=r1, only={"c1", "c6"})
    chk("resume: c1 kept from the earlier run with the same commits", r2["checks"]["c1"].get("resumed") is True, json.dumps(r2["checks"]["c1"]))

    # fault 10: a resumed run cut off at check 2 still holds the check it resumed from in its verdict file
    c = ctx()
    c.out = os.path.join(c.scratch, "keep.json")
    r1 = verify(c, only={"c1"})
    def interrupted(cmd, **kw):
        if any("run.mjs" in str(x) for x in cmd):
            raise RuntimeError("the lease cut the run off at check 2")
        return run(cmd, **kw)
    ci = ctx()
    ci.out = os.path.join(ci.scratch, "keep.json")
    ci.runner = interrupted
    try:
        verify(ci, prior=r1)
    except RuntimeError:
        pass
    kept = json.load(open(ci.out, encoding="utf-8")).get("checks", {})
    chk("fault 10: a resumed run cut off at check 2 still holds the kept check in its verdict file",
        kept.get("c1", {}).get("status") == "pass" and kept["c1"].get("resumed") is True, kept)

    shutil.rmtree(d, ignore_errors=True)
    bad = 0
    for name, ok, info in ok_all:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else "\n       " + str(info)[:1500]))
    print("%d of %d hold" % (len(ok_all) - bad, len(ok_all)))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if "--selftest" in a:
        return selftest()
    arg = lambda k, dflt=None: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else dflt
    if not a or a[0].startswith("--") or not arg("--copy"):
        print(__doc__)
        return 3
    step = a[0]
    copy = os.path.abspath(arg("--copy"))
    state_path = arg("--state", os.path.join(copy, "build", "STATE.json"))
    try:
        state = json.load(open(state_path, encoding="utf-8"))
    except (OSError, ValueError) as e:
        print("VERIFY-MECH: nothing run: STATE.json not read (%s)" % e)
        return 3
    out = arg("--out", "/home/claude/verify-%s.json" % step)
    c = Ctx(step, copy, arg("--trusted", "/home/claude/trusted"), state, arg("--ready-start", "/home/claude/ready-start"),
            arg("--base", "origin/stage-1-build"), arg("--branch", "origin/stage-1-wip/%s" % step),
            arg("--scratch", "/home/claude/vm-%s" % step), float(arg("--minutes", "20")), float(arg("--budget", "45")),
            int(arg("--ticks", "6000")), arg("--node", "node"), int(arg("--reruns", "2")),
            regress=[x for x in (arg("--regress") or "").split(",") if x] or None)
    prior = None
    if "--resume" in a and os.path.exists(out):
        try:
            prior = json.load(open(out, encoding="utf-8"))
        except ValueError:
            prior = None
    only = set(x for x in (arg("--only") or "").split(",") if x) or None
    c.out = out
    res = verify(c, only, prior)
    json.dump(res, open(out, "w", encoding="utf-8"), indent=1)
    print(summary(res))
    return {"pass": 0, "fail": 1}.get(res["verdict"], 2)


if __name__ == "__main__":
    sys.exit(main())

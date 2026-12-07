#!/usr/bin/env python3
"""The lease (BUILD-METHOD 4.6): build/STAMP on branch stage-1-lease, written by plain commits on that branch only.

  lease.py claim RUN ROLE STEP     claim if the lease is stopped, dead or expired; a rejected push: another claimed first
  lease.py refresh RUN             mark it alive now (refused after the hard limit, or if it is not RUN's)
  lease.py stop RUN                mark it stopped
  lease.py status                  print the stamp and whether it is live
  lease.py own RUN                 exit 0 only if the lease is RUN's, claimed or alive, and inside its hard limit
  lease.py checkpoint STEP         commit the builder's working tree (its own paths only) to stage-1-wip/STEP and push
  lease.py selftest                planted faults against a scratch origin

STAMP: {"run", "role", "step", "claimed", "refreshed", "state": claimed | alive | stopped | expired}. Live: claimed
or alive, refreshed under 12 minutes ago and claimed under 55 minutes ago. The hard limit is 50 minutes after
the claim (LEASE_HARD_S overrides, for tests). Every write is a fast-forward push; nothing is ever forced.
Trial refs (the dry run): LEDGER_LEASE_REF names the lease branch (default stage-1-lease) and LEDGER_WIP_PREFIX the
checkpoint branches' prefix (default stage-1-wip/; for a trial lease X-lease, X-wip/). A trial never writes
stage-1-lease, stage-1-build or stage-1-wip/ (exit 2).
lease.sh keeps it alive (a shell loop); push.sh asks "own" before every push.
"""
import datetime as dt, json, os, shutil, subprocess, sys, tempfile

REAL_LEASE, REAL_BUILD, REAL_WIP = "stage-1-lease", "stage-1-build", "stage-1-wip/"
BRANCH = os.environ.get("LEDGER_LEASE_REF") or REAL_LEASE
WIP = os.environ.get("LEDGER_WIP_PREFIX") or (REAL_WIP if BRANCH == REAL_LEASE else
                                              (BRANCH[:-len("-lease")] if BRANCH.endswith("-lease") else BRANCH) + "-wip/")
HARD_S = int(os.environ.get("LEASE_HARD_S", 50 * 60))
LIVE_S, EXPIRE_S = int(os.environ.get("LEASE_LIVE_S", 12 * 60)), int(os.environ.get("LEASE_EXPIRE_S", 55 * 60))
OWN_PATHS = ["src", "data", "test/drivers", "test/cases", "test/builder", "build/HANDOFF.json", "build/DECISIONS.md",
             "build/PROGRESS.md", "package.json", "package-lock.json", "build.mjs", "index.html"]


def now():
    return dt.datetime.now(dt.timezone.utc).replace(microsecond=0)


def iso(d):
    return d.isoformat()


def git(*a, inp=None, env=None, check=True):
    r = subprocess.run(["git"] + list(a), capture_output=True, text=True, input=inp, env=env)
    if check and r.returncode:
        raise RuntimeError("git %s: %s" % (" ".join(a), r.stderr.strip()))
    return r


def fetch():
    git("fetch", "-q", "origin", BRANCH, check=False)
    r = git("rev-parse", "-q", "--verify", "origin/" + BRANCH, check=False)
    return r.stdout.strip() or None


def read_stamp(ref):
    if not ref:
        return None
    r = git("show", "%s:build/STAMP" % ref, check=False)
    try:
        return json.loads(r.stdout) if r.returncode == 0 else None
    except ValueError:
        return None


def live(s, at=None):
    at = at or now()
    if not s or s.get("state") not in ("claimed", "alive"):
        return False
    c = dt.datetime.fromisoformat(s["claimed"])
    f = dt.datetime.fromisoformat(s.get("refreshed") or s["claimed"])
    return (at - f).total_seconds() < LIVE_S and (at - c).total_seconds() < EXPIRE_S


def write(stamp, parent, msg):
    """One commit holding only build/STAMP, a fast-forward on the lease branch; False if the push is rejected."""
    blob = git("hash-object", "-w", "--stdin", inp=json.dumps(stamp, indent=1) + "\n").stdout.strip()
    sub = git("mktree", inp="100644 blob %s\tSTAMP\n" % blob).stdout.strip()
    tree = git("mktree", inp="040000 tree %s\tbuild\n" % sub).stdout.strip()
    args = ["commit-tree", tree, "-m", msg] + (["-p", parent] if parent else [])
    c = git(*args).stdout.strip()
    r = git("push", "-q", "origin", "%s:refs/heads/%s" % (c, BRANCH), check=False)
    return r.returncode == 0


def claim(run, role, step):
    head = fetch()
    s = read_stamp(head)
    if live(s):
        print("LEASE: live (%s, %s); exit" % (s.get("run"), s.get("role")))
        return 1
    unclean = bool(s and s.get("state") in ("claimed", "alive"))
    n = iso(now())
    stamp = {"run": run, "role": role, "step": step, "claimed": n, "refreshed": n, "state": "claimed"}
    if not write(stamp, head, "Lease: claimed by %s (%s %s)" % (run, role, step)):
        print("LEASE: the push was rejected, another session claimed first; exit")
        return 1
    print("LEASE: claimed%s" % (" (the last lease, %s, stopped uncleanly)" % s.get("run") if unclean else ""))
    return 0


def own(run, quiet=False):
    head = fetch()
    s = read_stamp(head)
    ok = bool(s and s.get("run") == run and s.get("state") in ("claimed", "alive")
              and (now() - dt.datetime.fromisoformat(s["claimed"])).total_seconds() < HARD_S)
    if not quiet and not ok:
        print("LEASE: not this run's, stopped, or past its hard limit (%s)" % (json.dumps(s) if s else "no stamp"))
    return (0 if ok else 1), head, s


def refresh(run):
    code, head, s = own(run)
    if code:
        return 1
    s = dict(s, refreshed=iso(now()), state="alive")
    return 0 if write(s, head, "Lease: alive, %s" % run) else 1


def stop(run):
    head = fetch()
    s = read_stamp(head)
    if not s or s.get("run") != run:
        print("LEASE: not this run's; nothing stopped")
        return 1
    s = dict(s, refreshed=iso(now()), state="stopped")
    return 0 if write(s, head, "Lease: stopped, %s" % run) else 1


def checkpoint(step):
    """The builder's working tree, its own paths only, as a commit on stage-1-wip/STEP (never its guarded files)."""
    branch = WIP + step
    git("fetch", "-q", "origin", branch, check=False)
    parent = git("rev-parse", "-q", "--verify", "origin/" + branch, check=False).stdout.strip() or git("rev-parse", "HEAD").stdout.strip()
    tmp_index = tempfile.mktemp(prefix="lease-index-")
    env = dict(os.environ, GIT_INDEX_FILE=tmp_index)
    try:
        git("read-tree", parent, env=env)
        top = git("rev-parse", "--show-toplevel").stdout.strip()
        paths = [p for p in OWN_PATHS if os.path.exists(os.path.join(top, p))]
        if paths:
            git("add", "-A", "--", *paths, env=env)
        tree = git("write-tree", env=env).stdout.strip()
    finally:
        if os.path.exists(tmp_index):
            os.remove(tmp_index)
    if tree == git("rev-parse", parent + "^{tree}").stdout.strip():
        print("CHECKPOINT: nothing changed")
        return 0
    c = git("commit-tree", tree, "-p", parent, "-m", "Checkpoint of %s by lease.sh (the builder's own paths)" % step).stdout.strip()
    r = git("push", "-q", "origin", "%s:refs/heads/%s" % (c, branch), check=False)
    print("CHECKPOINT: %s" % ("pushed" if r.returncode == 0 else "push refused: " + r.stderr.strip()[:200]))
    return r.returncode


def trial_refused():
    """A trial (a lease ref other than stage-1-lease) never touches the real refs."""
    if BRANCH == REAL_LEASE:
        return None
    if BRANCH == REAL_BUILD or WIP == REAL_WIP or WIP.rstrip("/") in (REAL_LEASE, REAL_BUILD):
        return "a trial lease (%s) with the real refs (wip prefix %s)" % (BRANCH, WIP)
    return None


def selftest():
    global BRANCH, WIP
    BRANCH, WIP = REAL_LEASE, REAL_WIP
    tmp = tempfile.mkdtemp(prefix="lease-")
    here = os.path.abspath(__file__)
    results = []
    try:
        origin = os.path.join(tmp, "origin.git")
        subprocess.run(["git", "init", "-q", "--bare", "-b", "main", origin], check=True)
        def clone(name):
            d = os.path.join(tmp, name)
            subprocess.run(["git", "clone", "-q", origin, d], check=True, capture_output=True)
            for k, v in (("user.email", "t@example.invalid"), ("user.name", "t")):
                subprocess.run(["git", "-C", d, "config", k, v], check=True)
            return d
        a, b = clone("a"), clone("b")
        open(os.path.join(a, "README"), "w").write("x\n")
        subprocess.run(["git", "-C", a, "add", "-A"], check=True)
        subprocess.run(["git", "-C", a, "commit", "-q", "-m", "base"], check=True)
        subprocess.run(["git", "-C", a, "push", "-q", "origin", "HEAD:main"], check=True)
        def run(d, *args, env=None):
            e = {k: v for k, v in os.environ.items() if not k.startswith("LEDGER_")}
            e.update(env or {})
            return subprocess.run([sys.executable, here] + list(args), cwd=d, capture_output=True, text=True, env=e)
        r = run(a, "claim", "run-a", "build", "A1")
        results.append(("claim on a stopped (missing) lease", r.returncode == 0, r.stdout))
        r = run(b, "claim", "run-b", "verify", "A1")
        results.append(("a second session while the lease is live exits", r.returncode == 1 and "live" in r.stdout, r.stdout))
        results.append(("own: the claimant owns it", run(a, "own", "run-a").returncode == 0, ""))
        results.append(("own: another run does not", run(b, "own", "run-b").returncode == 1, ""))
        r = run(a, "refresh", "run-a")
        st = json.loads(git_out(a, "show", "origin/%s:build/STAMP" % BRANCH))
        results.append(("refresh marks it alive", r.returncode == 0 and st["state"] == "alive", r.stdout + r.stderr))
        r = run(a, "refresh", "run-a", env={"LEASE_HARD_S": "0"})
        results.append(("refresh refused past the hard limit", r.returncode == 1, r.stdout))
        # a race: both read the same stopped lease, both push; the second is rejected
        run(a, "stop", "run-a")
        subprocess.run(["git", "-C", b, "fetch", "-q", "origin", BRANCH], check=True)
        r1 = run(a, "claim", "run-a2", "build", "A1")
        # b claims from its stale view: force its fetch to fail by pointing at the old ref is not possible, so
        # emulate the race by writing from the stale parent directly
        stale = git_out(b, "rev-parse", "origin/" + BRANCH).strip()
        cwd = os.getcwd()
        os.chdir(b)
        try:
            pushed = write({"run": "run-b2", "role": "build", "step": "A1", "claimed": iso(now()), "refreshed": iso(now()), "state": "claimed"}, stale, "race")
        finally:
            os.chdir(cwd)
        results.append(("two claims from one stopped lease: the second push is rejected", r1.returncode == 0 and not pushed, ""))
        # dead lease: claimed, never refreshed for over 12 minutes (LEASE_LIVE_S 0 makes any lease dead)
        r = run(b, "claim", "run-b3", "build", "A1", env={"LEASE_LIVE_S": "0"})
        results.append(("a dead lease is claimed, the old one named as unclean", r.returncode == 0 and "uncleanly" in r.stdout, r.stdout))
        r = run(b, "stop", "run-b3")
        st = json.loads(git_out(b, "show", "origin/%s:build/STAMP" % BRANCH))
        results.append(("stop marks it stopped", r.returncode == 0 and st["state"] == "stopped", ""))
        results.append(("stop by another run refused", run(a, "stop", "run-a2").returncode == 1, ""))
        # checkpoint: own paths go up, a harness change does not
        os.makedirs(os.path.join(a, "src"), exist_ok=True)
        os.makedirs(os.path.join(a, "harness"), exist_ok=True)
        open(os.path.join(a, "src", "game.js"), "w").write("export const x = 1;\n")
        open(os.path.join(a, "harness", "oracle.mjs"), "w").write("export default () => true;\n")
        r = run(a, "checkpoint", "A1")
        files = git_out(a, "ls-tree", "-r", "--name-only", "origin/stage-1-wip/A1") if r.returncode == 0 else ""
        results.append(("checkpoint pushes the builder's paths and leaves guarded ones out", "src/game.js" in files and "harness/oracle.mjs" not in files, files))
        # the lease branch only ever holds build/STAMP
        files = git_out(a, "ls-tree", "-r", "--name-only", "origin/" + BRANCH)
        results.append(("the lease branch holds only build/STAMP", files.split() == ["build/STAMP"], files))
        # trial refs: the claim and the checkpoint go to the trial's branches, never the real ones
        trial = {"LEDGER_LEASE_REF": "stage-1-trial-lease"}
        before = git_out(a, "ls-remote", "origin", "refs/heads/stage-1-lease", "refs/heads/stage-1-wip/*")
        r = run(b, "claim", "run-t", "build", "T0", env=trial)
        os.makedirs(os.path.join(a, "data"), exist_ok=True)
        open(os.path.join(a, "data", "trial.json"), "w").write("{}\n")
        r2 = run(a, "checkpoint", "T0", env=trial)
        heads = git_out(a, "ls-remote", "origin")
        after = git_out(a, "ls-remote", "origin", "refs/heads/stage-1-lease", "refs/heads/stage-1-wip/*")
        results.append(("trial: the claim writes stage-1-trial-lease and the checkpoint stage-1-trial-wip/T0, the real refs unchanged",
                        r.returncode == 0 and r2.returncode == 0 and "refs/heads/stage-1-trial-lease" in heads
                        and "refs/heads/stage-1-trial-wip/T0" in heads and before == after, heads))
        r = run(b, "claim", "run-t2", "build", "T0", env=dict(trial, LEDGER_WIP_PREFIX="stage-1-wip/"))
        results.append(("trial planted: a trial lease with the real wip prefix is refused", r.returncode == 2, r.stdout))
        r = run(b, "claim", "run-t3", "build", "T0", env={"LEDGER_LEASE_REF": "stage-1-build"})
        results.append(("trial planted: a lease ref naming stage-1-build is refused", r.returncode == 2, r.stdout))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    bad = 0
    for name, ok, got in results:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else "\n       %s" % got.strip()[:300]))
    print("%d of %d hold" % (len(results) - bad, len(results)))
    return 1 if bad else 0


def git_out(d, *a):
    return subprocess.run(["git", "-C", d] + list(a), capture_output=True, text=True).stdout


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        return 2
    cmd = a[0]
    if cmd == "selftest":
        return selftest()
    why = trial_refused()
    if why:
        print("LEASE: refused, " + why)
        return 2
    if cmd == "claim" and len(a) >= 4:
        return claim(a[1], a[2], a[3])
    if cmd == "refresh" and len(a) >= 2:
        return refresh(a[1])
    if cmd == "stop" and len(a) >= 2:
        return stop(a[1])
    if cmd == "own" and len(a) >= 2:
        return own(a[1])[0]
    if cmd == "status":
        s = read_stamp(fetch())
        print(json.dumps(s), "live" if live(s) else "not live")
        return 0
    if cmd == "checkpoint" and len(a) >= 2:
        return checkpoint(a[1])
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main())

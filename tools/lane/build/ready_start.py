#!/usr/bin/env python3
"""The ready-made start (BUILD-METHOD 4.1 phase 0 item 5; TECH-PLAN 7 and 9 step 1).

Three things a fresh cloud session would otherwise spend minutes making again: the compiled town
(one-sim.wasm, built from tools/lane/one-sim by one-sim.sh setup and wasm), the art (the 13 picture
and rig files of the prototype's published page) and node_modules (npm ci --ignore-scripts on the
prototype's package-lock.json). They are made once, gathered into one folder outside the repository,
and written down here by size and SHA-256 in harness/ready-start.json. Every build session's first
command checks its copy against that file and stops on any difference.

  python tools/lane/build/ready_start.py make  [--wasm F] [--assets D] [--out D]
      gather the three into --out (default /home/claude/ready-start) and write harness/ready-start.json
  python tools/lane/build/ready_start.py check [--out D]
      compare --out against harness/ready-start.json; exit 0 only when every file matches
  python tools/lane/build/ready_start.py selftest
      plant a one-byte change, a missing file and an extra file in a copy; each must be caught

node_modules is checked as a tree: every file's path, size and hash, folded into one digest and one
digest per package, so a changed, missing or added file anywhere in it fails the check, and the failure
names the package (the per-file list would pass the 500 KB guard).
Exit codes: 0 good; 1 a difference; 3 nothing to check (a missing folder or manifest never reads as good).
"""
import argparse, hashlib, json, os, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
PROTO = os.path.join(REPO, "tools", "lane", "prototype")
MANIFEST = os.path.join(REPO, "harness", "ready-start.json")
DEFAULT_OUT = "/home/claude/ready-start"
DEFAULT_WASM = os.path.join(os.environ.get("ONE_SIM_WORK", "/home/claude/one-sim-work"), "wasm", "one-sim.wasm")
DEFAULT_ASSETS = os.environ.get("LEDGER_PROTO_ASSETS", "/home/claude/proto-assets")


def sha_file(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def tree(folder):
    """Every regular file and link under folder: {relative path: {bytes, sha256}}; links by their target."""
    out = {}
    for root, dirs, files in os.walk(folder):
        dirs.sort()
        for n in sorted(files):
            p = os.path.join(root, n)
            rel = os.path.relpath(p, folder).replace(os.sep, "/")
            if os.path.islink(p):
                t = os.readlink(p).encode()
                out[rel] = {"bytes": len(t), "sha256": "link:" + hashlib.sha256(t).hexdigest()}
            else:
                out[rel] = {"bytes": os.path.getsize(p), "sha256": sha_file(p)}
    return out


def digest(files):
    h = hashlib.sha256()
    for rel in sorted(files):
        h.update(("%s\0%d\0%s\n" % (rel, files[rel]["bytes"], files[rel]["sha256"])).encode())
    return h.hexdigest()


def packages(nm):
    """node_modules folded per package (a scoped one by scope/name): {package: digest}, so a failure names it."""
    by = {}
    for rel, v in nm.items():
        parts = rel.split("/")
        key = "/".join(parts[:2]) if parts[0].startswith("@") and len(parts) > 2 else parts[0]
        by.setdefault(key, {})[rel] = v
    return {k: digest(v) for k, v in sorted(by.items())}


def describe(out):
    """What a folder holds, in the manifest's shape."""
    single = {}
    for part in ("wasm", "art"):
        d = os.path.join(out, part)
        if os.path.isdir(d):
            for rel, v in tree(d).items():
                single[part + "/" + rel] = v
    nm = os.path.join(out, "node_modules")
    nm_files = tree(nm) if os.path.isdir(nm) else {}
    return single, nm_files


def make(a):
    if not os.path.isfile(a.wasm):
        print("NOTHING MADE: no compiled town at %s (run tools/lane/one-sim/one-sim.sh setup, then wasm)" % a.wasm)
        return 3
    sys.path.insert(0, PROTO)
    import build as B  # the prototype's own build: its asset check and its npm ci
    probs = B.check_assets(a.assets)
    if probs:
        print("NOTHING MADE: the art does not match the published page:", "; ".join(probs))
        return 1
    out = os.path.abspath(a.out)
    if out == REPO or out.startswith(REPO + os.sep):
        print("the ready-made start must live outside the repository")
        return 2
    if os.path.isdir(out):
        shutil.rmtree(out)
    os.makedirs(os.path.join(out, "wasm"))
    shutil.copy2(a.wasm, os.path.join(out, "wasm", "one-sim.wasm"))
    shutil.copytree(a.assets, os.path.join(out, "art"))
    work = tempfile.mkdtemp(prefix="ready-start-npm-")
    shutil.copy2(os.path.join(PROTO, "project", "package.json"), work)
    shutil.copy2(os.path.join(PROTO, "project", "package-lock.json"), work)
    subprocess.run(["npm", "ci", "--ignore-scripts", "--no-audit", "--no-fund"], cwd=work, check=True,
                   stdout=subprocess.DEVNULL)
    shutil.move(os.path.join(work, "node_modules"), os.path.join(out, "node_modules"))
    shutil.rmtree(work, ignore_errors=True)
    single, nm = describe(out)
    head = subprocess.run(["git", "rev-parse", "HEAD"], cwd=REPO, capture_output=True, text=True).stdout.strip()
    node = subprocess.run(["node", "-v"], capture_output=True, text=True).stdout.strip()
    npm = subprocess.run(["npm", "-v"], capture_output=True, text=True).stdout.strip()
    man = {
        "what": "The ready-made start: the compiled town, the art and node_modules (BUILD-METHOD 4.1 phase 0 item 5).",
        "hashed_on": head,
        "made_with": {"node": node, "npm": npm,
                      "package_lock_sha256": sha_file(os.path.join(PROTO, "project", "package-lock.json")),
                      "one_sim_source_sha256": sha_file(os.path.join(REPO, "tools", "lane", "one-sim", "wasm", "one_sim.cpp")),
                      "art_from": json.load(open(os.path.join(PROTO, "PUBLISHED.json")))["page"]},
        "files": single,
        "node_modules": {"files": len(nm), "bytes": sum(v["bytes"] for v in nm.values()), "digest": digest(nm),
                         "packages": packages(nm)},
    }
    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(MANIFEST, "w", encoding="utf-8", newline="\n") as f:
        json.dump(man, f, indent=1, sort_keys=True)
        f.write("\n")
    print("made %s: %d files, node_modules %d files (%d bytes, digest %s)" % (
        out, len(single), len(nm), man["node_modules"]["bytes"], man["node_modules"]["digest"][:16]))
    return 0


def check(out, manifest=MANIFEST, quiet=False):
    """Differences between the folder and the manifest; [] means it matches. None: nothing to check."""
    if not os.path.isfile(manifest) or not os.path.isdir(out):
        return None
    man = json.load(open(manifest, encoding="utf-8"))
    single, nm = describe(out)
    probs = []
    for rel, want in sorted(man["files"].items()):
        got = single.get(rel)
        if got is None:
            probs.append("missing: " + rel)
        elif got != want:
            probs.append("changed: %s (%d bytes %s, wanted %d bytes %s)" % (
                rel, got["bytes"], got["sha256"][:12], want["bytes"], want["sha256"][:12]))
    for rel in sorted(set(single) - set(man["files"])):
        probs.append("extra: " + rel)
    if digest(nm) != man["node_modules"]["digest"]:
        want, got = man["node_modules"]["packages"], packages(nm)
        for k in sorted(set(want) | set(got)):
            if k not in got:
                probs.append("missing: node_modules/" + k)
            elif k not in want:
                probs.append("extra: node_modules/" + k)
            elif got[k] != want[k]:
                probs.append("changed: node_modules/" + k)
        if not probs:
            probs.append("node_modules digest differs")
    return probs


def report(probs, out):
    if probs is None:
        print("NOTHING CHECKED: no ready-made start at %s or no manifest at %s" % (out, MANIFEST))
        return 3
    if probs:
        print("ready-made start DIFFERS (%d):" % len(probs))
        print("\n".join("  " + p for p in probs[:40]))
        return 1
    print("ready-made start matches its manifest")
    return 0


def selftest(out):
    """Three planted faults on a copy of the real folder: each must be caught; the clean copy must pass."""
    if check(out) is None:
        print("NOTHING CHECKED: make the ready-made start first")
        return 3
    results = []
    with tempfile.TemporaryDirectory() as t:
        cp = os.path.join(t, "rs")
        shutil.copytree(out, cp, symlinks=True)
        results.append(("clean copy passes", check(cp) == []))
        w = os.path.join(cp, "wasm", "one-sim.wasm")
        data = bytearray(open(w, "rb").read())
        data[len(data) // 2] ^= 1
        open(w, "wb").write(bytes(data))
        p = check(cp)
        results.append(("one byte of the town changed", any("changed: wasm/one-sim.wasm" in x for x in p)))
        shutil.copy2(os.path.join(out, "wasm", "one-sim.wasm"), w)
        art = sorted(os.listdir(os.path.join(cp, "art")))[0]
        os.remove(os.path.join(cp, "art", art))
        p = check(cp)
        results.append(("a picture missing", any(("missing: art/" + art) in x for x in p)))
        shutil.copy2(os.path.join(out, "art", art), os.path.join(cp, "art", art))
        extra = os.path.join(cp, "node_modules", "three", "planted.js")
        open(extra, "w").write("// planted\n")
        p = check(cp)
        results.append(("a file added inside node_modules", any("changed: node_modules/three" in x for x in p)))
        os.remove(extra)
        results.append(("restored copy passes again", check(cp) == []))
    for name, ok in results:
        print("%-36s %s" % (name, "caught/ok" if ok else "MISSED"))
    return 0 if all(ok for _, ok in results) else 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("what", choices=["make", "check", "selftest"])
    ap.add_argument("--wasm", default=DEFAULT_WASM)
    ap.add_argument("--assets", default=DEFAULT_ASSETS)
    ap.add_argument("--out", default=DEFAULT_OUT)
    a = ap.parse_args()
    if a.what == "make":
        return make(a)
    if a.what == "check":
        return report(check(a.out), a.out)
    return selftest(a.out)


if __name__ == "__main__":
    sys.exit(main())

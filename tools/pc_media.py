#!/usr/bin/env python3
"""Stage 1's PC side (BUILD-METHOD 4.13): reads the cloud's brief from pc-inbox, voices each prepared line with Pocket
on this PC, watermarks it, checks it, and pushes the files with a manifest to pc-results.

    python tools/pc_media.py status                      # the brief on origin/pc-inbox: items, kinds, owed or made
    python tools/pc_media.py run                         # make every owed voice item and push to origin/pc-results
    python tools/pc_media.py run --brief FILE --branch pc-results-test   # the route test (tests/pc-media/BRIEF-TEST.json)
    python tools/pc_media.py run --dry ...               # make and check, write the manifest, push nothing

THE BRIEF (build/pc/BRIEF.json on pc-inbox, written in the cloud): {"brief": N, "items": [{"id", "kind" (voice, music,
sound, radio), "speaker" (ron, sheila, darren), "words", "length_s": [min, max], "path" (under media/pc/)}]}.
THE RESULT (pc-results): the files at their paths and build/pc/MANIFEST.json {"brief", "made", "items": [{"id", "path",
"seconds", "bytes", "sha256", "watermark", "rms_db"}], "owed": [{"id", "why"}]}; the cloud's verifier folds it.

Each voice file must: last within its length range; be under 500 KB (4.13); carry real sound (RMS above -45 dBFS over
its length); read the watermark back (tools/voice-live/watermark_wav.py, RULINGS 24 Sep). A file failing any check is
not pushed: its id goes to "owed" with the reason. Music, radio voices and sounds stay owed until their tools and his
casting yes exist (4.13: new voices only on his yes). Speakers map to the cast's voice names: ron rocco, sheila lena,
darren sam (tools/voice-live/pocket-server.py's CAST).

Works in F:/LedgerTools/game-inputs/pc-media/<time>/ and a worktree of the results branch beside it; never in the
session's own checkout. WHY: order n07-5, 7 December 2026.
"""
import datetime
import hashlib
import json
import math
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
WORK = pathlib.Path("F:/LedgerTools/game-inputs/pc-media")
POCKET_PY = pathlib.Path("F:/LedgerTools/pocket-tts/env/Scripts/python.exe")
MARK_PY = pathlib.Path("F:/LedgerTools/voice-env-export/Scripts/python.exe")
SPEAK = ROOT / "tools" / "voice-live" / "speak_lines_pocket.py"
MARK = ROOT / "tools" / "voice-live" / "watermark_wav.py"
CAST = {"ron": "rocco", "sheila": "lena", "darren": "sam",            # the brief names speakers by character id (8 Dec)
        "ron_kirby": "rocco", "sheila_dunn": "lena", "darren_milner": "sam"}
PROMPTS = ROOT / "game-design" / "pocket-voices"                       # Darren's Pocket recast (VCTK p286, 26 Oct)
RATE, LOW_RATE, EDGE_S = 24000, 16000, 0.25                           # build/pc/README.md: 24 kHz, 16 kHz when over 500 KB
MAX_BYTES = 500_000                                  # the size guard's media/pc/ limit (git-size-guard.py)
FLOOR_DB = -45.0
STRETCH_MAX = 1.10                                   # at most 10% slower, pitch kept (shape(), 8 Dec)


def git(*args, cwd=ROOT, check=True):
    r = subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True, encoding="utf-8")
    if check and r.returncode:
        raise SystemExit("git %s: %s" % (" ".join(args), r.stderr.strip()[:300]))
    return r.stdout


def remote_json(branch, path):
    git("fetch", "-q", "origin", branch, check=False)
    r = subprocess.run(["git", "show", "origin/%s:%s" % (branch, path)], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    return json.loads(r.stdout) if r.returncode == 0 else None


def done_ids(manifest):
    m = manifest or {}
    return {r["id"] for r in (m.get("files") or m.get("items") or [])}


def rms_db(wav):
    import soundfile as sf
    data, _ = sf.read(str(wav), dtype="float32")
    if data.ndim > 1:
        data = data.mean(axis=1)
    ms = float((data.astype("float64") ** 2).mean()) if len(data) else 0.0
    return round(10 * math.log10(ms), 1) if ms > 0 else -200.0


def check_item(item, wav, mark):
    import soundfile as sf
    info = sf.info(str(wav))
    secs = round(info.frames / info.samplerate, 2)
    lo, hi = item.get("length_s", [0, 60])
    size = wav.stat().st_size
    level = rms_db(wav)
    faults = []
    if not lo <= secs <= hi:
        faults.append("lasts %.2f s, outside %s-%s" % (secs, lo, hi))
    if size >= MAX_BYTES:
        faults.append("%d bytes, not under 500 KB" % size)
    if level < FLOOR_DB:
        faults.append("RMS %.1f dBFS, under %.0f" % (level, FLOOR_DB))
    if not mark or mark.get("marked", 0) < 0.5:
        faults.append("watermark does not read back")
    row = {"id": item["id"], "path": item["path"], "bytes": size, "length_s": secs,
           "sha256": hashlib.sha256(wav.read_bytes()).hexdigest(), "watermark": (mark or {}).get("marked"), "rms_db": level}
    return row, faults


def shape(src, dst, min_s=0.0):
    """build/pc/README.md 3-4: mono, silence at each end trimmed to about a quarter second, 24 kHz, or 16 kHz when
    16-bit at 24 kHz would reach 500 KB; written as float, the watermark step writes the 16-bit file.
    min_s (8 Dec, advisor 437): Pocket is deterministic, so a take a little under the brief's lowest length comes out
    the same each time; the speech between the edges is slowed, pitch kept, to 2% over the lowest length, but only
    when that needs at most 10% (STRETCH_MAX); longer gaps stay short and are held."""
    import numpy as np
    import soundfile as sf
    data, sr = sf.read(str(src), dtype="float32")
    if data.ndim > 1:
        data = data.mean(axis=1)
    loud = np.flatnonzero(np.abs(data) > max(1e-4, float(np.abs(data).max()) * 0.02))
    if len(loud):
        pad = int(EDGE_S * sr)
        data = data[max(0, loud[0] - pad):loud[-1] + pad]
    secs = len(data) / sr
    if min_s and secs < min_s and min_s * 1.02 / secs <= STRETCH_MAX:
        import librosa
        pad = int(EDGE_S * sr)
        head, body, tail = data[:pad], data[pad:len(data) - pad], data[len(data) - pad:]
        want = min_s * 1.02 - 2 * EDGE_S
        body = librosa.effects.time_stretch(body, rate=len(body) / sr / want).astype("float32")
        data = np.concatenate([head, body, tail])
    rate = RATE if len(data) / sr * RATE * 2 + 44 < MAX_BYTES else LOW_RATE
    if rate != sr:
        t = np.arange(int(len(data) * rate / sr)) * (sr / rate)
        data = np.interp(t, np.arange(len(data)), data).astype("float32")
    sf.write(str(dst), data, rate, subtype="FLOAT")


def make_voices(items, out):
    jobs = [{"who": CAST[i["speaker"]], "lines": [i["words"]], "id": i["id"]} for i in items]
    made = {}
    for job in jobs:                                   # one job a line, so each WAV is named by its brief id
        d = out / job["id"]
        d.mkdir(parents=True, exist_ok=True)
        (d / "jobs.json").write_text(json.dumps([{"who": job["who"], "lines": job["lines"]}]), encoding="utf-8")
        r = subprocess.run([str(POCKET_PY), str(SPEAK), str(d / "jobs.json"), "--prompts", str(PROMPTS)], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
        wav = d / ("%s-1.wav" % job["who"])
        if r.returncode or not wav.exists():
            made[job["id"]] = (None, "Pocket failed: %s" % (r.stderr.strip().splitlines() or ["no output"])[-1][:200])
            continue
        shaped = d / "shaped.wav"
        shape(wav, shaped, next(i for i in items if i["id"] == job["id"]).get("length_s", [0])[0])
        marked = d / "marked.wav"
        m = subprocess.run([str(MARK_PY), "-I", str(MARK), str(shaped), str(marked)], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
        line = [x for x in m.stdout.splitlines() if x.startswith("{")]
        made[job["id"]] = (marked if marked.exists() else None, json.loads(line[-1]) if line else None)
    return made


def run(args):
    brief_path = args[args.index("--brief") + 1] if "--brief" in args else None
    branch = args[args.index("--branch") + 1] if "--branch" in args else "pc-results"
    dry = "--dry" in args
    brief = json.loads(pathlib.Path(brief_path).read_text(encoding="utf-8")) if brief_path else remote_json("pc-inbox", "build/pc/BRIEF.json")
    if not brief:
        print("pcMedia brief=none outcome=WAIT (no build/pc/BRIEF.json on origin/pc-inbox yet)")
        return 0
    done = done_ids(remote_json(branch, "build/pc/MANIFEST.json"))
    stamp = datetime.datetime.now().strftime("%Y-%m-%d-%H%M%S")
    out = WORK / stamp
    out.mkdir(parents=True, exist_ok=True)
    voice = [i for i in brief["items"] if i.get("kind") == "voice" and i["id"] not in done and i.get("speaker") in CAST]
    owed = [{"id": i["id"], "why": "kind %s: its tool or his casting yes not yet in place" % i.get("kind")}
            for i in brief["items"] if i["id"] not in done and i not in voice]
    rows, staged = [], []
    for iid, (wav, mark) in make_voices(voice, out).items():
        item = next(i for i in voice if i["id"] == iid)
        if wav is None:
            owed.append({"id": iid, "why": mark if isinstance(mark, str) else "watermark step failed"})
            continue
        row, faults = check_item(item, wav, mark)
        if faults:
            owed.append({"id": iid, "why": "; ".join(faults)})
        else:
            rows.append(row)
            staged.append((wav, item["path"]))
    manifest = {"version": 1, "brief_version": brief.get("version"), "made": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
                "by": "his PC (Pocket)", "files": rows, "held": owed}
    (out / "MANIFEST.json").write_text(json.dumps(manifest, indent=1), encoding="utf-8")
    pushed = "no"
    if rows and not dry:
        pushed = publish(branch, staged, manifest, out)
    print("pcMedia brief=%s made=%d owed=%d pushed=%s work=%s" % (brief.get("version"), len(rows), len(owed), pushed, out.as_posix()))
    for o in owed:
        print("  owed %s: %s" % (o["id"], o["why"]))
    return 0 if not [o for o in owed if o["id"] in {v["id"] for v in voice}] else 1


def publish(branch, staged, manifest, out):
    tree = WORK / ("worktree-" + branch)
    exists = subprocess.run(["git", "ls-remote", "--exit-code", "--heads", "origin", branch], cwd=ROOT, capture_output=True).returncode == 0
    if tree.exists():
        git("worktree", "remove", "--force", str(tree), check=False)
    if exists:
        git("fetch", "-q", "origin", branch)
        git("worktree", "add", "-q", "--detach", str(tree), "origin/" + branch)
    else:                                              # a results branch starts empty, never from wip
        git("worktree", "add", "-q", "--no-checkout", "--detach", str(tree))
        git("switch", "-q", "--orphan", "pcmedia-" + branch, cwd=tree)
    old = {}
    mpath = tree / "build" / "pc" / "MANIFEST.json"
    if mpath.exists():
        old = json.loads(mpath.read_text(encoding="utf-8"))
    for wav, rel in staged:
        dst = tree / rel if rel.startswith("media/pc/") else tree / "media" / "pc" / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(wav.read_bytes())
    keep = [r for r in old.get("files", old.get("items", [])) if r["id"] not in {x["id"] for x in manifest["files"]}]
    merged = dict(manifest, files=keep + manifest["files"])
    mpath.parent.mkdir(parents=True, exist_ok=True)
    mpath.write_text(json.dumps(merged, indent=1), encoding="utf-8")
    git("add", "media", "build", cwd=tree)
    git("commit", "-q", "-m", "PC media for brief %s: %d made, %d held" % (manifest["brief_version"], len(manifest["files"]), len(manifest["held"])), cwd=tree)
    git("push", "-q", "origin", "HEAD:refs/heads/" + branch, cwd=tree)
    head = git("rev-parse", "--short", "HEAD", cwd=tree).strip()
    git("worktree", "remove", "--force", str(tree), check=False)
    git("branch", "-q", "-D", "pcmedia-" + branch, check=False)
    return head


def status():
    brief = remote_json("pc-inbox", "build/pc/BRIEF.json")
    if not brief:
        print("pcMedia brief=none (no build/pc/BRIEF.json on origin/pc-inbox yet)")
        return 0
    done = done_ids(remote_json("pc-results", "build/pc/MANIFEST.json"))
    kinds = {}
    for i in brief["items"]:
        kinds.setdefault(i.get("kind"), [0, 0])[i["id"] in done] += 1
    print("pcMedia brief=%s %s" % (brief.get("version"), " ".join("%s=%d owed/%d made" % (k, v[0], v[1]) for k, v in kinds.items())))
    return 0


if __name__ == "__main__":
    a = sys.argv[1:]
    sys.exit(run(a) if a[:1] == ["run"] else status())

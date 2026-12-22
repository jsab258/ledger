#!/usr/bin/env python3
"""A fresh player for a built lab (PLAYER-1, the harness piece due before B4f).

  python3 harness/playtest/play.py --dist DIST --src SRC --lab drive|walk [--drill N] --out OUT [--port 8871]
          [--seconds 300] [--budget 10] [--minutes 50] [--name A]
  python3 harness/playtest/play.py --selftest

A fresh Claude session plays the lab through player.mjs (the chair), by DualSense, seeing film of its own play at true
speed, and writes what it thought of it. It is told what the game wants to be and how to press; never a fault, a check
or a history of the lab. Before it plays it must list what a player could try there, and it cannot finish while
anything on its list is unsettled and it still has time, money and play left (point 3). A thing is settled when the
player says it took place and what it saw, or has failed at it in two different stretches: on 22 Dec 2026 two players
ticked off a box neither had touched, because naming a thing was enough. OUT/REPORT.md is its report,
OUT/coverage.json its list with what was tried when, OUT/session.json the spending and why it ended.

The key is read from LEDGER_CLAUDE_KEY inside this process only; never printed, logged or written, and taken out of the
chair's environment, since the chair runs the game. Spending stops at --budget dollars. Exit 0: a report by the player;
2: it ran out before reporting (what it had is written, and says so); 3: no key, or the chair or the calls failed.
"""
import argparse, base64, json, os, subprocess, sys, time, urllib.error, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
URL = "https://api.anthropic.com/v1/messages"
MODEL = os.environ.get("PLAYER_MODEL", "claude-opus-5-6")
# dollars a million tokens: in, written to the cache, read from the cache, out (an upper reading, so the stop is early)
PRICE = {"input_tokens": 5.0, "cache_creation_input_tokens": 6.25, "cache_read_input_tokens": 0.5, "output_tokens": 25.0}
SECRET = ("LEDGER_CLAUDE_KEY", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "CLAUDE_CODE_OAUTH_TOKEN")
PER_SHEET = 12

SYSTEM = """You are a player, not a tester with a checklist. You are an adult who plays on a PS5 with a DualSense pad and has finished GTA V, Red Dead Redemption 2, Sleeping Dogs and Kingdom Come: Deliverance 2. You have no patience for anything broken, ugly or unfinished, and you say so plainly. You also say what is good.

The game is LEDGER: a third-person crime game set in a small British port town in October 1990. You play Frank, who drives a minicab. It wants to stand beside the games above in how it looks, moves and feels. What you have in front of you is one of its labs: a place to try one part of the game. Nobody has told you anything about how good it is, and you have no notes on it.

You play by calling play, a few seconds at a time, and you see film of what your hands did: numbered pictures in order, each with its time. The pictures are the game at true speed. Ask for more pictures a second when you want to see how something moves. You get no sound and no rumble, so say nothing of them. The answer also gives the words on screen and the speed and turning your eyes would take from the motion.

Before you play, call plan: list everything a curious player would try here, from what you can see and from what games like this let you do. Add to it as you find more. Then play as you would at home: use everything, go everywhere, be careless, change your mind. Look hard at how everything looks and moves while you do it, not only at whether it works. When you have tried something on your list, call settle: say whether it really took place, and what you saw. Pressing towards a thing and missing it is not trying it; go again another way. You cannot finish while something on your list is unsettled and you still have play left.

When you are done call finish with your report: first how it was, honestly, and whether you would go on playing; then everything that bothered you, worst first, each with what you saw, the times and picture numbers, how sure you are, and what a good game does there; then what was good. Leave out nothing you noticed, however small. Report only what you saw in the pictures or the figures."""

PART = {"type": "object", "additionalProperties": False, "properties": {
    "s": {"type": "number", "description": "seconds this part lasts"},
    "left": {"type": "array", "items": {"type": "number"}, "description": "left stick [x, y], -1 to 1; y 1 is up"},
    "right": {"type": "array", "items": {"type": "number"}, "description": "right stick [x, y]"},
    "L2": {"type": "number", "description": "0 to 1"}, "R2": {"type": "number", "description": "0 to 1"},
    "hold": {"type": "array", "items": {"type": "string"}, "description": "buttons held through this part"},
    "tap": {"type": "array", "items": {"type": "string"}, "description": "buttons tapped at its start"},
    "fps": {"type": "number", "description": "pictures a second, 5 if left out, 20 at most; 10 or more to judge how something moves"}},
    "required": ["s"]}
TOOLS = [
    {"name": "plan", "description": "List what a player could try here. Call it before the first play, and again to add more.",
     "input_schema": {"type": "object", "properties": {"things": {"type": "array", "items": {"type": "string"}}}, "required": ["things"]}},
    {"name": "play", "description": "Play one stretch, 12 seconds at most over all its parts. Buttons: cross, circle, square, triangle, L1, R1, L3, R3, options, create, up, down, left, right. A stick or button not named in a part is let go.",
     "input_schema": {"type": "object", "properties": {
         "parts": {"type": "array", "items": PART}}, "required": ["parts"]}},
    {"name": "settle", "description": "Say what came of things on your list, after the stretch that tried them. happened: false if it did not take place; it then stays open until a second, different go.",
     "input_schema": {"type": "object", "properties": {"things": {"type": "array", "items": {"type": "object", "properties": {
         "n": {"type": "integer"}, "happened": {"type": "boolean"}, "saw": {"type": "string", "description": "what you saw, with the time"}}, "required": ["n", "happened", "saw"]}}}, "required": ["things"]}},
    {"name": "finish", "description": "Give your report and stop playing.",
     "input_schema": {"type": "object", "properties": {"report": {"type": "string"}}, "required": ["report"]}}]


def cost(u):
    return sum((u.get(k) or 0) * p for k, p in PRICE.items()) / 1e6


def ask(messages, system=SYSTEM, only=None):
    key = (os.environ.get("LEDGER_CLAUDE_KEY") or "").strip()
    if not key:
        raise RuntimeError("LEDGER_CLAUDE_KEY is not set in this environment")
    body = {"model": MODEL, "max_tokens": 16000, "tools": TOOLS, "messages": messages,
            "system": [{"type": "text", "text": system, "cache_control": {"type": "ephemeral"}}]}
    if only:
        body["messages"] = messages[:-1] + [{**messages[-1], "content": messages[-1]["content"] + [{"type": "text", "text": only}]}]
    data = json.dumps(body).encode()
    for go in range(4):
        req = urllib.request.Request(URL, data=data, method="POST", headers={
            "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=600) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            why = e.read().decode("utf-8", "replace")[:300]
            if e.code not in (408, 429, 500, 502, 503, 529) or go == 3:
                raise RuntimeError("the API answered %d: %s" % (e.code, why))
        except (urllib.error.URLError, TimeoutError) as e:
            if go == 3:
                raise RuntimeError("the call failed: %s" % e)
        time.sleep(10 * (go + 1))


def cached(messages):
    """The cache mark on the newest message only (and the one before it, so the last turn's cache is read)."""
    marks = [i for i, m in enumerate(messages) if m["role"] == "user"][-2:]
    out = []
    for i, m in enumerate(messages):
        if m["role"] == "user":
            c = [{k: v for k, v in b.items() if k != "cache_control"} for b in m["content"]]
            if i in marks:
                c[-1] = {**c[-1], "cache_control": {"type": "ephemeral"}}
            m = {**m, "content": c}
        out.append(m)
    return out


class Chair:
    def __init__(self, a):
        env = {k: v for k, v in os.environ.items() if k not in SECRET}
        self.port, self.log = a.port, open(os.path.join(a.out, "chair.log"), "w")
        cmd = ["node", os.path.join(HERE, "player.mjs"), "--dist", a.dist, "--src", a.src, "--lab", a.lab, "--out", a.out, "--port", str(a.port), "--seed", str(a.seed)]
        if a.lab == "walk":
            cmd += ["--drill", str(a.drill)]
        self.p = subprocess.Popen(cmd, env=env, stdout=self.log, stderr=subprocess.STDOUT)
        for _ in range(240):
            if self.p.poll() is not None:
                raise RuntimeError("the chair stopped: " + open(self.log.name).read()[-300:])
            if "the chair is ready" in open(self.log.name).read():
                return
            time.sleep(1)
        raise RuntimeError("the chair was not ready in four minutes")

    def play(self, parts):
        req = urllib.request.Request("http://127.0.0.1:%d/play" % self.port, data=json.dumps(parts).encode(), method="POST")
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        try:
            with opener.open(req, timeout=900) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            return json.loads(e.read())

    def stop(self):
        try:
            urllib.request.build_opener(urllib.request.ProxyHandler({})).open("http://127.0.0.1:%d/stop" % self.port, timeout=30).read()
        except Exception:
            pass
        if self.p.poll() is None:
            self.p.terminate()


def picture(path):
    return {"type": "image", "source": {"type": "base64", "media_type": "image/jpeg", "data": base64.b64encode(open(path, "rb").read()).decode()}}


def text(t):
    return {"type": "text", "text": t}


def film(r):
    """What the player sees of one stretch: its sheets, the words and the motion."""
    if r.get("error"):
        return [text("That could not be played: " + r["error"])]
    said = {k: r[k] for k in ("playedSeconds", "frames", "onScreen", "motion") if k in r}
    said["frames"] = os.path.basename(r["frames"].split(" to ")[0]) + " to " + os.path.basename(r["frames"].split(" to ")[1])
    return [picture(s) for s in r["sheets"]] + [text(json.dumps(said, ensure_ascii=False))]


def run(a, asker=ask, chair=None):
    os.makedirs(a.out, exist_ok=True)
    t0, spent, calls, things, tried, played = time.time(), 0.0, 0, [], {}, 0.0
    report, ended, turns, stretch, goes = None, None, 0, 0, {}
    c = chair or Chair(a)
    try:
        first = film(c.play([{"s": 0.5}]))
        messages = [{"role": "user", "content": [text("You pick up the pad. This is what you see. You have about %d seconds of play. Call plan first." % a.seconds)] + first}]
        while report is None:
            left = lambda: a.seconds - played
            over = "the money" if spent > a.budget * 0.85 else "the time" if time.time() - t0 > a.minutes * 60 else "the play" if left() <= 0 else None
            turns += 1
            if spent >= a.budget:
                ended = ended or ("the money", turns)
                break
            if ended and turns - ended[1] > 2:
                break
            if over and not ended:
                ended = (over, turns)
            r = asker(cached(messages), only="Play is over. Call finish now with your whole report." if ended else None)
            spent += cost(r.get("usage", {})); calls += 1
            if r.get("stop_reason") == "refusal":
                raise RuntimeError("the player declined")
            uses = [b for b in r.get("content", []) if b.get("type") == "tool_use"]
            if r.get("stop_reason") == "max_tokens" or not uses:
                keep = [b for b in r.get("content", []) if b.get("type") != "tool_use"]
                if keep and r.get("stop_reason") != "max_tokens":
                    messages.append({"role": "assistant", "content": keep})
                    messages.append({"role": "user", "content": [text("Go on: call plan, play or finish.")]})
                continue
            messages.append({"role": "assistant", "content": r["content"]})
            answers = []
            for u in uses:
                i, out = u.get("input") or {}, None
                if u["name"] == "plan":
                    things += [str(t) for t in i.get("things", [])]
                    out = [text("Your list:\n" + "\n".join("%d. %s%s" % (n + 1, t, " (settled)" if n + 1 in tried else "") for n, t in enumerate(things)))]
                elif u["name"] == "play":
                    if not things:
                        out = [text("Call plan first: list what a player could try here.")]
                    elif ended:
                        out = [text("Play is over. Call finish with your report.")]
                    else:
                        res = c.play(i.get("parts", []))
                        if not res.get("error"):
                            played, stretch = res["playedSeconds"], res["stretch"]
                        rest = [n + 1 for n in range(len(things)) if n + 1 not in tried]
                        out = film(res) + [text("About %d seconds of play left. Not settled yet: %s." % (max(0, left()), ", ".join(map(str, rest)) or "nothing"))]
                elif u["name"] == "settle":
                    said = []
                    for t in i.get("things", []):
                        n = t.get("n")
                        if not isinstance(n, int) or not 0 < n <= len(things) or not str(t.get("saw", "")).strip():
                            said.append("%s: no such thing, or nothing said of what you saw." % n); continue
                        if stretch == 0:
                            said.append("%d: you have not played yet." % n); continue
                        g = goes.setdefault(n, [])
                        if stretch not in [q["stretch"] for q in g]:
                            g.append({"stretch": stretch, "happened": bool(t.get("happened")), "saw": str(t["saw"])[:400]})
                        elif t.get("happened"):
                            g[-1] = {"stretch": stretch, "happened": True, "saw": str(t["saw"])[:400]}
                        if g[-1]["happened"] or len(g) >= 2:
                            tried.setdefault(n, stretch); said.append("%d: settled." % n)
                        else:
                            said.append("%d: still open; have another go, another way." % n)
                    out = [text("\n".join(said) or "Nothing was said.")]
                elif u["name"] == "finish":
                    rest = [n + 1 for n in range(len(things)) if n + 1 not in tried]
                    if rest and not ended and left() > 5:
                        out = [text("Not yet: %d seconds of play are left and these are not settled: %s." % (left(), "; ".join("%d. %s" % (n, things[n - 1]) for n in rest)))]
                    elif not str(i.get("report", "")).strip():
                        out = [text("The report was empty.")]
                    else:
                        report, out = i["report"], [text("Thank you.")]
                answers.append({"type": "tool_result", "tool_use_id": u["id"], "content": out or [text("There is no such call.")]})
            messages.append({"role": "user", "content": answers})
            print("%s: turn %d, %.0f s played, $%.2f, %d of %d settled" % (a.name, turns, played, spent, len(tried), len(things)), flush=True)
    finally:
        if hasattr(c, "stop"):
            c.stop()
        rest = [t for n, t in enumerate(things) if n + 1 not in tried]
        json.dump([{"n": n + 1, "thing": t, "settledInStretch": tried.get(n + 1), "goes": goes.get(n + 1, [])} for n, t in enumerate(things)], open(os.path.join(a.out, "coverage.json"), "w"), indent=1)
        json.dump({"player": a.name, "model": MODEL, "calls": calls, "dollarsAtMost": round(spent, 2), "playedSeconds": played, "minutes": round((time.time() - t0) / 60, 1),
                   "ended": "by the player" if report and not ended else (ended[0] if ended else "failed") + " ran out" if ended else "failed", "unsettled": rest}, open(os.path.join(a.out, "session.json"), "w"), indent=1)
        open(os.path.join(a.out, "REPORT.md"), "w").write(report or "NO REPORT: this player stopped before it could write one. Nothing here is a pass.\n")
    return 0 if report else 2


def selftest():
    import tempfile
    bad = []
    def check(what, ok):
        print(("ok   " if ok else "FAIL ") + what)
        if not ok:
            bad.append(what)
    class Fake:
        n = 0
        def play(self, parts):
            self.n += 1
            return {"stretch": self.n, "playedSeconds": self.n * 4.0, "sheets": [], "frames": "/x/f0.jpg to /x/f9.jpg", "onScreen": {}, "motion": []}
    def script(*steps, price=1000):
        steps = list(steps)
        seen = []
        def asker(messages, only=None):
            seen.append((messages, only))
            name, i = steps.pop(0) if len(steps) > 1 else steps[0]
            return {"stop_reason": "tool_use", "usage": {"output_tokens": price}, "content": [{"type": "tool_use", "id": "t%d" % len(seen), "name": name, "input": i}]}
        return asker, seen
    def go(asker, **k):
        a = argparse.Namespace(out=tempfile.mkdtemp(prefix="ledger-player-"), seconds=20, budget=5, minutes=5, name="t", **{})
        for x, v in k.items():
            setattr(a, x, v)
        rc = run(a, asker, Fake())
        return rc, json.load(open(a.out + "/session.json")), json.load(open(a.out + "/coverage.json")), open(a.out + "/REPORT.md").read()
    P, F = ("play", {"parts": [{"s": 4}]}), ("finish", {"report": "It was poor."})
    S = lambda n, ok: ("settle", {"things": [{"n": n, "happened": ok, "saw": "something"}]})
    said = lambda m: json.dumps(m[-1]["content"])
    ask1, seen = script(P, ("plan", {"things": ["drive", "walk"]}), S(1, True), P, S(1, True), S(2, False), S(2, False), F, P, S(2, False), F)
    rc, s, cov, rep = go(ask1)
    check("no play before the list", "Call plan first" in said(seen[1][0]))
    check("nothing is settled before any play", "not played yet" in said(seen[3][0]))
    check("a thing that did not happen stays open, said twice of one stretch or not", "still open" in said(seen[6][0]) and "still open" in said(seen[7][0]))
    check("finishing with something open is refused, and it is named", "2. walk" in said(seen[8][0]))
    check("a second go in another stretch settles it, and the report is kept", rc == 0 and rep == "It was poor." and s["unsettled"] == [] and s["ended"] == "by the player")
    check("the list keeps what was seen on each go", [len(c["goes"]) for c in cov] == [1, 2] and cov[1]["goes"][1]["happened"] is False)
    ask2, seen = script(("plan", {"things": ["drive", "fly"]}), P)
    rc, s, cov, rep = go(ask2)
    check("play that runs out asks for the report, then stops with no pass", rc == 2 and "NO REPORT" in rep and s["ended"] == "the play ran out" and "Play is over" in (seen[-1][1] or ""))
    ask3, seen = script(("plan", {"things": ["drive"]}), P, price=50000)
    rc, s, cov, rep = go(ask3)
    check("the money stops it", rc == 2 and s["ended"] == "the money ran out" and s["dollarsAtMost"] < 5 + 1.3)  # never a call begun past it
    m = cached([{"role": "user", "content": [text("a")]}, {"role": "assistant", "content": []}, {"role": "user", "content": [text("b")]}, {"role": "assistant", "content": []}, {"role": "user", "content": [text("c")]}])
    check("two cache marks at most", sum("cache_control" in b for x in m for b in x["content"]) == 2 and "cache_control" not in m[0]["content"][0])
    print("%d faults" % len(bad))
    return 1 if bad else 0


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        sys.exit(selftest())
    ap = argparse.ArgumentParser()
    for n in ("dist", "src", "out"):
        ap.add_argument("--" + n, required=True)
    ap.add_argument("--lab", default="drive"); ap.add_argument("--drill", type=int, default=1); ap.add_argument("--name", default="A")
    ap.add_argument("--port", type=int, default=8871); ap.add_argument("--seed", type=int, default=1990); ap.add_argument("--seconds", type=float, default=300)
    ap.add_argument("--budget", type=float, default=10); ap.add_argument("--minutes", type=float, default=50)
    a = ap.parse_args()
    a.out = os.path.abspath(a.out)
    try:
        sys.exit(run(a))
    except RuntimeError as e:
        print("no: %s" % str(e)[:400]); sys.exit(3)

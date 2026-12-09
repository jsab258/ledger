#!/usr/bin/env python3
"""A builder slice's tokens split four ways (EFFICIENCY-1 section 4; build.md step 9).

  python3 tools/lane/build/token_split.py --agent AGENT_ID [--root ~/.claude/projects]
  python3 tools/lane/build/token_split.py --self [--root ~/.claude/projects]   this session's own transcript (the newest top-level one)
  python3 tools/lane/build/token_split.py FILE.jsonl      a subagent's transcript
  python3 tools/lane/build/token_split.py FILE.json       claude -p --output-format json output
  python3 tools/lane/build/token_split.py --selftest

The Agent tool's result gives the builder's total tokens and its agentId, not the split. The split is in data the
run already writes: Claude Code keeps each subagent's transcript at
ROOT/<project>/<session>/subagents/agent-<agentId>.jsonl, and every assistant message there carries the API's own
usage (input_tokens, cache_read_input_tokens, cache_creation_input_tokens, output_tokens). A message streamed in
several blocks repeats one message id, so each id is counted once, at the largest figure each field reached.
claude -p's JSON output carries the same four in modelUsage (else usage).

Prints one JSON object: {"builder_tokens": {"fresh_input", "cache_read", "cache_write", "output"}, "total",
"messages", "models", "source"}. When nothing is found it prints {"builder_tokens": "not reported", ...} and exits 3.
It reads token counts only: never a message's text, and never a key or token of any other kind.
"""
import glob, json, os, sys

FIELDS = (("fresh_input", "input_tokens"), ("cache_read", "cache_read_input_tokens"),
          ("cache_write", "cache_creation_input_tokens"), ("output", "output_tokens"))


def from_transcript(path):
    per = {}
    models = set()
    with open(path, encoding="utf-8", errors="replace") as fh:
        for n, line in enumerate(fh):
            try:
                d = json.loads(line)
            except ValueError:
                continue
            m = d.get("message") if isinstance(d, dict) else None
            if d.get("type") != "assistant" or not isinstance(m, dict) or not isinstance(m.get("usage"), dict):
                continue
            key = m.get("id") or d.get("requestId") or "line-%d" % n
            u = m["usage"]
            cur = per.setdefault(key, {k: 0 for k, _ in FIELDS})
            for k, src in FIELDS:
                cur[k] = max(cur[k], int(u.get(src) or 0))
            if m.get("model"):
                models.add(m["model"])
    if not per:
        return None
    tot = {k: sum(x[k] for x in per.values()) for k, _ in FIELDS}
    return {"builder_tokens": tot, "total": sum(tot.values()), "messages": len(per), "models": sorted(models), "source": path}


def from_print_json(path):
    out = json.load(open(path, encoding="utf-8"))
    mu = out.get("modelUsage")
    if isinstance(mu, dict) and mu:
        names = (("fresh_input", "inputTokens"), ("cache_read", "cacheReadInputTokens"),
                 ("cache_write", "cacheCreationInputTokens"), ("output", "outputTokens"))
        tot = {k: sum(int(m.get(src) or 0) for m in mu.values()) for k, src in names}
        return {"builder_tokens": tot, "total": sum(tot.values()), "messages": out.get("num_turns"), "models": sorted(mu), "source": path}
    u = out.get("usage")
    if isinstance(u, dict) and any(src in u for _, src in FIELDS):
        tot = {k: int(u.get(src) or 0) for k, src in FIELDS}
        return {"builder_tokens": tot, "total": sum(tot.values()), "messages": out.get("num_turns"), "models": "not reported", "source": path}
    return None


def find_agent(agent, root):
    hits = glob.glob(os.path.join(root, "*", "*", "subagents", "agent-%s.jsonl" % agent))
    return max(hits, key=os.path.getmtime) if hits else None


def split(path):
    if not path or not os.path.exists(path):
        return None
    return from_print_json(path) if path.endswith(".json") else from_transcript(path)


def selftest():
    import tempfile
    out = []
    def chk(name, ok, info=""):
        out.append((name, bool(ok), info))
    root = tempfile.mkdtemp()
    sub = os.path.join(root, "-home-claude", "sess-1", "subagents")
    os.makedirs(sub)
    msg = lambda mid, i, r, w, o, model="claude-opus-5-5": json.dumps({"type": "assistant", "message": {"id": mid, "model": model, "role": "assistant",
        "content": [{"type": "text", "text": "words never read"}], "usage": {"input_tokens": i, "cache_read_input_tokens": r, "cache_creation_input_tokens": w, "output_tokens": o}}})
    lines = [json.dumps({"type": "user", "message": {"role": "user", "content": "brief"}}),
             msg("m1", 4405, 0, 20426, 1), msg("m1", 4405, 0, 20426, 380),  # one message streamed in two blocks
             msg("m2", 12, 24831, 900, 1500), "not json", json.dumps({"type": "assistant", "message": {"id": "m3"}})]
    p = os.path.join(sub, "agent-abc123.jsonl")
    open(p, "w").write("\n".join(lines) + "\n")
    r = split(find_agent("abc123", root))
    chk("a transcript found by agentId and split four ways",
        r and r["builder_tokens"] == {"fresh_input": 4417, "cache_read": 24831, "cache_write": 21326, "output": 1880}, json.dumps(r))
    chk("planted: a message streamed in two blocks counts once (2 messages, not 3)", r and r["messages"] == 2, json.dumps(r))
    chk("the total is the four parts' sum", r and r["total"] == 4417 + 24831 + 21326 + 1880)
    chk("planted: no transcript for that agent gives nothing", find_agent("zzz", root) is None and split(None) is None)
    e = os.path.join(sub, "agent-empty.jsonl")
    open(e, "w").write(json.dumps({"type": "user", "message": {"content": "x"}}) + "\n")
    chk("planted: a transcript with no usage gives nothing", split(e) is None)
    pj = os.path.join(root, "out.json")
    json.dump({"modelUsage": {"deepseek-flash": {"inputTokens": 10, "cacheReadInputTokens": 20, "cacheCreationInputTokens": 0, "outputTokens": 5, "costUSD": 9}}, "num_turns": 4}, open(pj, "w"))
    r = split(pj)
    chk("claude -p output: modelUsage split", r and r["builder_tokens"] == {"fresh_input": 10, "cache_read": 20, "cache_write": 0, "output": 5}, json.dumps(r))
    json.dump({"result": "done", "total_cost_usd": 3}, open(pj, "w"))
    chk("planted: claude -p output with no counts gives nothing", split(pj) is None)
    rc = __import__("subprocess").run([sys.executable, os.path.abspath(__file__), "--agent", "zzz", "--root", root], capture_output=True, text=True)
    chk("planted: the command with nothing found exits 3 and says not reported", rc.returncode == 3 and '"not reported"' in rc.stdout, rc.stdout + rc.stderr)
    chk("it never prints a message's text", "words never read" not in json.dumps(split(p)))
    own = os.path.join(root, "-home-claude", "sess-1.jsonl")
    open(own, "w").write(msg("s1", 7, 70, 3, 9) + "\n")
    os.utime(p, None)  # the subagent's transcript is the newest file, and must still not be taken
    chk("--self: the session's own transcript, not a newer subagent's", find_self(root) == own, str(find_self(root)))
    chk("planted: --self with no transcript gives nothing", find_self(tempfile.mkdtemp()) is None)
    bad = 0
    for name, ok, info in out:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else " (" + info + ")"))
    print("%d of %d hold" % (len(out) - bad, len(out)))
    return 1 if bad else 0


def find_self(root):
    """The session's own transcript: the most recently written .jsonl under root that is not a subagent's (AUDIT-1
    records: every session's own token cost was "not reported", so the meter could not be split by role)."""
    best = None
    for d, _, files in os.walk(root):
        if os.sep + "subagents" in d:
            continue
        for f in files:
            if f.endswith(".jsonl"):
                q = os.path.join(d, f)
                m = os.path.getmtime(q)
                if best is None or m > best[0]:
                    best = (m, q)
    return best[1] if best else None


def main():
    a = sys.argv[1:]
    if "--selftest" in a:
        return selftest()
    arg = lambda k, d=None: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else d
    if "--agent" in a:
        path = find_agent(arg("--agent"), os.path.expanduser(arg("--root", "~/.claude/projects")))
    elif "--self" in a:
        path = find_self(os.path.expanduser(arg("--root", "~/.claude/projects")))
    elif a and not a[0].startswith("--"):
        path = a[0]
    else:
        print(__doc__)
        return 2
    r = split(path)
    if r is None:
        print(json.dumps({"builder_tokens": "not reported", "source": path or "no transcript found"}))
        return 3
    print(json.dumps(r))
    return 0


if __name__ == "__main__":
    sys.exit(main())

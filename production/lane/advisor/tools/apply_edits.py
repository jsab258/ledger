# Applies "=== EDIT / FILE / ACTION / ANCHOR / TEXT / === END" blocks.
# usage: apply_edits.py EDITS ROOT PREFIX [FILE_FILTER] [--dry]
import re, sys, os
args = [a for a in sys.argv[1:] if a != "--dry"]
dry = "--dry" in sys.argv
edits, root, prefix = args[0], args[1], args[2]
filt = args[3] if len(args) > 3 else ""
s = open(edits).read()
blocks = re.findall(r"^=== EDIT\n(.*?)^=== END", s, re.S | re.M)
ok = bad = skip = 0
cache = {}
for b in blocks:
    m = re.match(r"FILE: (.*?)\nACTION: (.*?)\nANCHOR: (.*?)\nTEXT:\n(.*)", b, re.S)
    if not m:
        print("MALFORMED", b[:120].replace("\n", " | ")); bad += 1; continue
    f, act, anc, txt = m.group(1).strip(), m.group(2).strip(), m.group(3), m.group(4)
    if txt.endswith("\n"): txt = txt[:-1]
    if filt and filt not in f: skip += 1; continue
    p = os.path.join(root, f.replace(prefix, "", 1))
    if p not in cache:
        if not os.path.exists(p):
            print("NOFILE", f); bad += 1; continue
        cache[p] = open(p).read().split("\n")
    lines = cache[p]
    idx = [i for i, l in enumerate(lines) if l == anc]
    if len(idx) != 1:
        print("FAIL", len(idx), f, "|", anc[:90]); bad += 1; continue
    i = idx[0]; new = txt.split("\n") if txt != "" else []
    if act == "replace": lines[i:i+1] = new
    elif act == "insert-after": lines[i+1:i+1] = new
    elif act == "insert-before": lines[i:i] = new
    else: print("BADACTION", act); bad += 1; continue
    ok += 1
if not dry:
    for p, lines in cache.items(): open(p, "w").write("\n".join(lines))
print(("DRY " if dry else "") + "applied", ok, "failed", bad, "skipped", skip, "of", len(blocks))

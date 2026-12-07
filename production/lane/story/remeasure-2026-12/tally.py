# Tally blind readers: python3 tally.py DIR (holds packs/LABELS.txt and reader-N/RESULT.md)
import re, sys, os, statistics as st
d = sys.argv[1]
labels = {}
for line in open(os.path.join(d, "packs", "LABELS.txt")):
    m = re.match(r"reader (\d+): (.*)", line.strip())
    if m:
        labels[m.group(1)] = dict(x.split("=") for x in m.group(2).split(", "))
overall, aspects, recog = {}, {}, {}
for r, lab in sorted(labels.items()):
    t = open(os.path.join(d, f"reader-{r}", "RESULT.md")).read()
    for L, g in lab.items():
        m = re.search(r"^\*\*%s: ([0-9]+(?:\.[0-9]+)?)" % L, t, re.M)
        if m: overall.setdefault(g, []).append(float(m.group(1)))
    for m in re.finditer(r"^(?:- )?SCORES (A\d+): (.*)$", t, re.M):
        for L, v in re.findall(r"([A-J])=(\d+)", m.group(2)):
            aspects.setdefault(lab[L], {}).setdefault(m.group(1), []).append(int(v))
    L = [k for k, v in lab.items() if v == "LEDGER"][0]
    m = re.search(r"^(?:- )?\*?%s\*?: (.*)$" % L, t.split("## D")[1] if "## D" in t else t, re.M)
    recog[r] = m.group(1) if m else "?"
mean = lambda xs: round(st.mean(xs), 2)
print("Overall (mean of three):")
for g, xs in sorted(overall.items(), key=lambda kv: -st.mean(kv[1])):
    print(f"  {g}: {mean(xs)} {xs}")
print("Fifteen-aspect average:")
for g in sorted(aspects, key=lambda g: -st.mean([st.mean(v) for v in aspects[g].values()])):
    print(f"  {g}: {mean([st.mean(v) for v in aspects[g].values()])}")
print("LEDGER by aspect (and best of the eight shipped):")
for a in sorted(aspects["LEDGER"], key=lambda a: int(a[1:])):
    best = max((mean(aspects[g][a]), g) for g in aspects if g != "LEDGER")
    print(f"  {a}: {mean(aspects['LEDGER'][a])} {aspects['LEDGER'][a]}  best shipped {best[1]} {best[0]}")
print("Recognition of LEDGER's page:", recog)

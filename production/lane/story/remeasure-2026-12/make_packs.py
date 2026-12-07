# Builds three reader packs for the December re-measure from the fix round's reader-7 pack:
# same ruler and the same eight disguised pages, LEDGER's page replaced, labels reshuffled by seed.
# usage: python3 make_packs.py LEDGER_PAGE.md OUTDIR [SEED] [FIRST_READER_NUMBER]
import re, random, sys, os
base = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(base, "..", "fix-2026-12", "overall", "reader-7", "PACK.md")
labels7 = dict(x.split("=") for x in "A=LAN B=LEDGER C=RDR2 D=SD E=HIT F=WDL G=GTAV H=KCD2 J=G4".split())
text = open(src).read()
parts = re.split(r"^# Story ([A-J])\n", text, flags=re.M)
head, pages = parts[0], {}
for i in range(1, len(parts), 2):
    pages[labels7[parts[i]]] = parts[i + 1].rstrip() + "\n"
assert len(pages) == 9, pages.keys()
page, out = sys.argv[1], sys.argv[2]
seed = int(sys.argv[3]) if len(sys.argv) > 3 else 20261207
first = int(sys.argv[4]) if len(sys.argv) > 4 else 10
pages["LEDGER"] = open(page).read().rstrip() + "\n"
os.makedirs(out, exist_ok=True)
letters = list("ABCDEFGHJ"); keys = sorted(pages)
rng = random.Random(seed); lines = [f"Seed {seed}. LEDGER is " + page + "; the eight others are the reader check's disguised summaries, unchanged, taken from fix-2026-12/overall/reader-7/PACK.md."]
for r in (first, first + 1, first + 2):
    order = keys[:]; rng.shuffle(order)
    body = head + "".join(f"# Story {L}\n{pages[k]}\n" for L, k in zip(letters, order))
    open(os.path.join(out, f"PACK-reader-{r}.md"), "w").write(body)
    lines.append(f"reader {r}: " + ", ".join(f"{L}={k}" for L, k in zip(letters, order)))
open(os.path.join(out, "LABELS.txt"), "w").write("\n".join(lines) + "\n")
print("\n".join(lines))

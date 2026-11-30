"""Apply a helper's edits file (<<<EDIT path>>> <<<OLD>>> ... <<<NEW>>> ... <<<END>>>) by exact replacement.
Usage: python apply_edits.py <edits.md> [--dry]
Each OLD must occur exactly once in its file at the time it is applied. Reports every failure; applies the rest."""
import re, sys, pathlib

root = pathlib.Path('/home/claude/ledger')
src = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')
dry = '--dry' in sys.argv
pat = re.compile(r'<<<EDIT (.+?)>>>\n<<<OLD>>>\n(.*?)\n<<<NEW>>>\n(.*?)\n?<<<END>>>', re.S)
ok = fail = 0
for m in pat.finditer(src):
    path, old, new = m.group(1).strip(), m.group(2), m.group(3)
    p = root / path
    if not p.exists():
        print('MISSING FILE', path); fail += 1; continue
    t = p.read_text(encoding='utf-8')
    n = t.count(old)
    if n != 1:
        print(f'FAIL ({n} matches) {path}: {old[:120]!r}'); fail += 1; continue
    if not dry:
        p.write_text(t.replace(old, new, 1), encoding='utf-8')
    ok += 1
print(f'applied {ok}, failed {fail}')

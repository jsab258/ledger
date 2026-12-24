#!/usr/bin/env python3
# join.json = every change in the game's own files as short pairs { file, old, new }, made by comparing the untouched code with work/game. Each `old` stands exactly once in its file. python3 tools/edits.py
import json, os, re, difflib
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = os.path.join(H, '..', 'night-code', 'game', 'src'); B = os.path.join(H, 'work', 'game', 'src'); out = []
for d, _, fs in os.walk(B, followlinks=False):
    for f in sorted(fs):
        p = os.path.relpath(os.path.join(d, f), B)
        if p.startswith('hook') or p in ('layout.js', 'layout0.js') or not p.endswith('.js'): continue
        a = open(os.path.join(A, p)).read(); b = open(os.path.join(B, p)).read()
        if a == b: continue
        tok = lambda s: re.findall(r'\w+|\s+|[^\w\s]', s); la, lb = a.split('\n'), b.split('\n'); sm = difflib.SequenceMatcher(None, la, lb, autojunk=False); pos = 0; starts = [0]
        for l in la: starts.append(starts[-1] + len(l) + 1)
        for op, i0, i1, j0, j1 in sm.get_opcodes():
            if op == 'equal': continue
            x, y = '\n'.join(la[i0:i1]), '\n'.join(lb[j0:j1]); base = starts[i0]
            if op == 'insert': x = ''; y = y + '\n'
            ta, tb = tok(x), tok(y); m = difflib.SequenceMatcher(None, ta, tb, autojunk=False); segs = []
            for o, p0, p1, q0, q1 in m.get_opcodes():
                if o == 'equal': continue
                s0 = len(''.join(ta[:p0])); s1 = len(''.join(ta[:p1])); new = ''.join(tb[q0:q1])
                if segs and s0 - segs[-1][1] < 60: segs[-1] = [segs[-1][0], s1, segs[-1][2] + x[segs[-1][1]:s0] + new]
                else: segs.append([s0, s1, new])
            for s0, s1, new in segs:
                l, r = base + s0, base + s1
                while a.count(a[l:r]) != 1 or r - l < 24: 
                    if l > 0: l -= 1
                    if r < len(a) and (a.count(a[l:r]) != 1 or r - l < 24): r += 1
                out.append({'file': p, 'old': a[l:r], 'new': a[l:base + s0] + new + a[base + s1:r]})
json.dump(out, open(os.path.join(H, 'join.json'), 'w'), ensure_ascii=False, indent=1); print(len(out), 'changes in', len({o['file'] for o in out}), 'files,', os.path.getsize(os.path.join(H, 'join.json')) // 1024, 'kB')
